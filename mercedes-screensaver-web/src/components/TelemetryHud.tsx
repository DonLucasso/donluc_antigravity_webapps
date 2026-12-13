import type { TelemetryStats } from '../three/SceneManager';
import { LIGHTING_MOTIFS, type ScreensaverSettings } from '../types/settings';

interface TelemetryHudProps {
  visible: boolean;
  show: boolean;
  isPlaying: boolean;
  settings: ScreensaverSettings;
  telemetry: TelemetryStats | null;
}

function formatTriangles(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return String(count);
}

export function TelemetryHud({
  visible,
  show,
  isPlaying,
  settings,
  telemetry,
}: TelemetryHudProps) {
  if (!show) return null;

  const motifLabel = LIGHTING_MOTIFS[settings.lightingMotif].label;
  const dirLabel = settings.rotationDirection === 'clockwise' ? '↻ CW' : '↺ CCW';
  const angleText = telemetry ? `${String(telemetry.angleDeg).padStart(3, '0')}°` : '---°';
  const scaleText = telemetry ? `${telemetry.currentScale.toFixed(2)}×` : `${settings.logoSize.toFixed(2)}×`;

  return (
    <aside
      aria-label="Real-time animation telemetry"
      className={`pointer-events-none fixed left-4 top-4 z-20 select-none rounded-[10px] border border-white/10 bg-[#1c1c1e]/70 px-3 py-2 font-mono text-[10px] leading-[1.45] tabular-nums tracking-tight text-zinc-400 backdrop-blur-md transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Row 1: Frame & Memory & Viewport */}
      <div className="flex flex-wrap items-center gap-x-2">
        <span className="text-zinc-200">
          {telemetry && telemetry.fps > 0 ? `${telemetry.fps} FPS` : '-- FPS'}
        </span>
        <span className="text-zinc-600">·</span>
        <span>
          {telemetry && telemetry.frameTimeMs > 0
            ? `${telemetry.frameTimeMs.toFixed(1)} ms`
            : '--.- ms'}
        </span>
        {telemetry?.memoryMb !== null && telemetry?.memoryMb !== undefined && (
          <>
            <span className="text-zinc-600">·</span>
            <span>MEM {telemetry.memoryMb} MB</span>
          </>
        )}
        {telemetry && (
          <>
            <span className="text-zinc-600">·</span>
            <span>
              {telemetry.width}×{telemetry.height} @{telemetry.dpr.toFixed(telemetry.dpr % 1 === 0 ? 0 : 1)}x
            </span>
          </>
        )}
      </div>

      {/* Row 2: Live Animation State */}
      <div className="flex flex-wrap items-center gap-x-2">
        <span className={isPlaying ? 'text-[#30D158]' : 'text-[#FF9F0A]'}>
          {isPlaying ? '● PLAYING' : '❚❚ PAUSED'}
        </span>
        <span className="text-zinc-600">·</span>
        <span>
          {dirLabel} {settings.rotationSpeed.toFixed(2)}×
        </span>
        <span className="text-zinc-600">·</span>
        <span>Y {angleText}</span>
        <span className="text-zinc-600">·</span>
        <span>SCALE {scaleText}</span>
      </div>

      {/* Row 3: Studio & WebGL Render */}
      <div className="flex flex-wrap items-center gap-x-2 text-zinc-500">
        <span className="text-zinc-300">{motifLabel}</span>
        <span className="text-zinc-600">·</span>
        <span>LIGHT {settings.lightIntensity.toFixed(2)}×</span>
        <span className="text-zinc-600">·</span>
        <span>SPARKLE {settings.sparkleIntensity.toFixed(2)}×</span>
        {telemetry && (
          <>
            <span className="text-zinc-600">·</span>
            <span>
              {telemetry.drawCalls} DC / {formatTriangles(telemetry.triangles)} TRI
            </span>
          </>
        )}
      </div>
    </aside>
  );
}
