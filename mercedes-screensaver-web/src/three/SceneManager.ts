import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import {
  LIGHTING_MOTIFS,
  type LightingMotifId,
  type ScreensaverSettings,
} from '../types/settings';
import { createStudioEnvironment } from './createStudioEnv';

const BASE_ROTATION_RAD_PER_SEC = 1.0;

export interface TelemetryStats {
  fps: number;
  frameTimeMs: number;
  memoryMb: number | null;
  angleDeg: number;
  currentScale: number;
  width: number;
  height: number;
  dpr: number;
  drawCalls: number;
  triangles: number;
}

function normalizeAngleDeg(radians: number): number {
  const deg = ((THREE.MathUtils.radToDeg(radians) % 360) + 360) % 360;
  return Math.round(deg) % 360;
}

interface PerformanceWithMemory extends Performance {
  memory?: {
    usedJSHeapSize: number;
  };
}

export class SceneManager {
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly fxaaPass: ShaderPass;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;
  private readonly logoPivot: THREE.Group;
  private readonly clock: THREE.Clock;

  private chromeMaterials: THREE.MeshStandardMaterial[] = [];
  private envTarget: THREE.WebGLRenderTarget | null = null;
  private activeMotifId: LightingMotifId | null = null;
  private settings: ScreensaverSettings;
  private isPlaying = true;
  private currentScale = 1;
  private baseModelScale = 1;
  private animationFrameId: number | null = null;
  private disposed = false;
  private telemetryCallback: ((stats: TelemetryStats) => void) | null = null;
  private telemetryFrames = 0;
  private telemetryFpsWindowStart = performance.now();
  private telemetryLastEmitTime = performance.now();
  private lastMeasuredFps = 0;
  private lastMeasuredFrameTimeMs = 0;
  private viewportWidth = 1;
  private viewportHeight = 1;

  constructor(container: HTMLElement, initialSettings: ScreensaverSettings) {
    this.container = container;
    this.settings = { ...initialSettings };
    this.currentScale = initialSettings.logoSize;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    this.viewportWidth = width;
    this.viewportHeight = height;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.info.autoReset = false;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#000000');

    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 5);

    this.keyLight = new THREE.DirectionalLight('#E0EBFA', 2.2);
    this.keyLight.position.set(5, 6, 4);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight('#9CC2F5', 0.9);
    this.rimLight.position.set(-4, -2, -5);
    this.scene.add(this.rimLight);

    this.logoPivot = new THREE.Group();
    this.scene.add(this.logoPivot);

    const pixelRatio = this.renderer.getPixelRatio();
    const maxSamples = this.renderer.capabilities.maxSamples ?? 0;
    const composerTarget = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      samples: Math.min(4, maxSamples),
    });

    this.composer = new EffectComposer(this.renderer, composerTarget);
    this.composer.setPixelRatio(pixelRatio);
    this.composer.addPass(new RenderPass(this.scene, this.camera));

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      initialSettings.sparkleIntensity * 0.45,
      0.35,
      0.9
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.fxaaPass = new ShaderPass(FXAAShader);
    this.fxaaPass.uniforms['resolution'].value.set(
      1 / (width * pixelRatio),
      1 / (height * pixelRatio)
    );
    this.composer.addPass(this.fxaaPass);

    this.clock = new THREE.Clock();

    this.applyMotifAndLighting(initialSettings, true);
    this.loadLogoModel();
    this.startLoop();
  }

  private disposeMaterial(material: THREE.Material | THREE.Material[]): void {
    if (Array.isArray(material)) {
      for (const mat of material) {
        mat.dispose();
      }
    } else {
      material.dispose();
    }
  }

  private disposeObjectResources(root: THREE.Object3D): void {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        this.disposeMaterial(obj.material);
      }
    });
  }

  private loadLogoModel(): void {
    const loader = new GLTFLoader();
    const modelUrl = `${import.meta.env.BASE_URL}models/mercedes_benz_logo.glb`;

    loader.load(
      modelUrl,
      (gltf) => {
        if (this.disposed) {
          this.disposeObjectResources(gltf.scene);
          return;
        }

        const model = gltf.scene;
        const motif = LIGHTING_MOTIFS[this.settings.lightingMotif];

        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            this.disposeMaterial(child.material);
            const mat = new THREE.MeshStandardMaterial({
              color: new THREE.Color(motif.baseMetalColor),
              metalness: 1.0,
              roughness: motif.roughness,
              envMapIntensity: motif.baseEnvIntensity * this.settings.lightIntensity,
            });
            child.material = mat;
            this.chromeMaterials.push(mat);
          }
        });

        // Center model at origin and normalize scale so 1.00x fills ~60% of viewport height
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        model.position.sub(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const visibleHeightAtZ0 =
          2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.position.z;
        const targetHeightAtOneX = visibleHeightAtZ0 * 0.6;

        this.baseModelScale = targetHeightAtOneX / maxDim;
        this.logoPivot.add(model);
        this.logoPivot.scale.setScalar(this.baseModelScale * this.currentScale);
      },
      undefined,
      (error) => {
        console.error('Failed to load Mercedes-Benz 3D model:', error);
      }
    );
  }

  private applyMotifAndLighting(settings: ScreensaverSettings, forceEnvRegen: boolean): void {
    const motif = LIGHTING_MOTIFS[settings.lightingMotif];

    if (forceEnvRegen || this.activeMotifId !== settings.lightingMotif) {
      const nextEnv = createStudioEnvironment(this.renderer, motif);
      if (this.envTarget) {
        this.envTarget.dispose();
      }
      this.envTarget = nextEnv;
      this.scene.environment = nextEnv.texture;
      this.activeMotifId = settings.lightingMotif;
    }

    this.keyLight.color.set(motif.keyColor);
    this.keyLight.intensity = motif.keyIntensity * settings.lightIntensity;

    this.rimLight.color.set(motif.rimColor);
    this.rimLight.intensity = motif.rimIntensity * settings.lightIntensity;

    for (const mat of this.chromeMaterials) {
      mat.color.set(motif.baseMetalColor);
      mat.roughness = motif.roughness;
      mat.envMapIntensity = motif.baseEnvIntensity * settings.lightIntensity;
    }

    this.bloomPass.strength = settings.sparkleIntensity * 0.45;
  }

  public updateSettings(nextSettings: ScreensaverSettings): void {
    if (this.disposed) return;
    this.settings = { ...nextSettings };
    this.applyMotifAndLighting(this.settings, false);
  }

  public setPlaying(playing: boolean): void {
    if (this.disposed) return;
    this.isPlaying = playing;
    if (playing) {
      this.clock.getDelta();
    }
  }

  private buildTelemetrySnapshot(): TelemetryStats {
    const perf = performance as PerformanceWithMemory;
    const memoryMb =
      typeof perf.memory?.usedJSHeapSize === 'number'
        ? Math.round(perf.memory.usedJSHeapSize / (1024 * 1024))
        : null;

    return {
      fps: this.lastMeasuredFps,
      frameTimeMs: this.lastMeasuredFrameTimeMs,
      memoryMb,
      angleDeg: normalizeAngleDeg(this.logoPivot.rotation.y),
      currentScale: this.currentScale,
      width: this.viewportWidth,
      height: this.viewportHeight,
      dpr: this.renderer.getPixelRatio(),
      drawCalls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles,
    };
  }

  public setTelemetryCallback(cb: ((stats: TelemetryStats) => void) | null): void {
    if (this.disposed) return;
    this.telemetryCallback = cb;
    this.telemetryFrames = 0;
    const now = performance.now();
    this.telemetryFpsWindowStart = now;
    this.telemetryLastEmitTime = now;
    this.lastMeasuredFps = 0;
    this.lastMeasuredFrameTimeMs = 0;
    if (cb) {
      cb(this.buildTelemetrySnapshot());
    }
  }

  public resize(width: number, height: number): void {
    if (this.disposed) return;
    const safeWidth = Math.max(width, 1);
    const safeHeight = Math.max(height, 1);
    this.viewportWidth = safeWidth;
    this.viewportHeight = safeHeight;

    this.camera.aspect = safeWidth / safeHeight;
    this.camera.updateProjectionMatrix();

    const pixelRatio = this.renderer.getPixelRatio();
    this.renderer.setSize(safeWidth, safeHeight);
    this.composer.setSize(safeWidth, safeHeight);
    this.fxaaPass.uniforms['resolution'].value.set(
      1 / (safeWidth * pixelRatio),
      1 / (safeHeight * pixelRatio)
    );
  }

  private startLoop(): void {
    const tick = () => {
      if (this.disposed) return;
      this.animationFrameId = requestAnimationFrame(tick);

      const delta = Math.min(this.clock.getDelta(), 0.1);

      if (this.isPlaying) {
        const directionSign = this.settings.rotationDirection === 'clockwise' ? -1 : 1;
        this.logoPivot.rotation.y +=
          delta * BASE_ROTATION_RAD_PER_SEC * this.settings.rotationSpeed * directionSign;
      }

      const targetScale = this.settings.logoSize;
      this.currentScale += (targetScale - this.currentScale) * Math.min(1, delta * 14);
      this.logoPivot.scale.setScalar(this.baseModelScale * this.currentScale);

      this.renderer.info.reset();
      this.composer.render();

      if (this.telemetryCallback) {
        this.telemetryFrames += 1;
        const now = performance.now();
        const fpsElapsedMs = now - this.telemetryFpsWindowStart;
        if (fpsElapsedMs >= 500) {
          this.lastMeasuredFps = Math.round((this.telemetryFrames * 1000) / fpsElapsedMs);
          this.lastMeasuredFrameTimeMs = fpsElapsedMs / this.telemetryFrames;
          this.telemetryFrames = 0;
          this.telemetryFpsWindowStart = now;
        }
        if (now - this.telemetryLastEmitTime >= 120) {
          this.telemetryCallback(this.buildTelemetrySnapshot());
          this.telemetryLastEmitTime = now;
        }
      }
    };

    this.animationFrameId = requestAnimationFrame(tick);
  }

  public dispose(): void {
    this.disposed = true;
    this.telemetryCallback = null;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }

    this.disposeObjectResources(this.scene);

    if (this.envTarget) {
      this.envTarget.dispose();
      this.envTarget = null;
    }
    this.scene.environment = null;
    this.chromeMaterials = [];

    for (const pass of this.composer.passes) {
      pass.dispose();
    }
    this.composer.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
