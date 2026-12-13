import * as THREE from 'three';
import type { LightingMotifConfig } from '../types/settings';

export function createStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  motif: LightingMotifConfig
): THREE.WebGLRenderTarget {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#000000');

  const geometry = new THREE.PlaneGeometry(1, 1);
  const materials: THREE.MeshBasicMaterial[] = [];

  for (const panel of motif.panels) {
    const color = new THREE.Color(panel.color).multiplyScalar(panel.intensity);
    const material = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
    });
    materials.push(material);

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...panel.position);
    mesh.scale.set(...panel.scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  }

  const renderTarget = pmremGenerator.fromScene(envScene, 0.035);

  geometry.dispose();
  for (const mat of materials) {
    mat.dispose();
  }
  pmremGenerator.dispose();

  return renderTarget;
}
