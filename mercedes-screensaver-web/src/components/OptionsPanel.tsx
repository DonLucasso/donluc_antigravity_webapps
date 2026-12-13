import { useEffect } from 'react';
import { ChevronsUpDown } from 'lucide-react';
import {
  LIGHTING_MOTIFS,
  type LightingMotifId,
  type ScreensaverSettings,
} from '../types/settings';
import { TickSlider } from './TickSlider';

interface OptionsPanelProps {
  isOpen: boolean;
  settings: ScreensaverSettings;
  onChange: (next: ScreensaverSettings) => void;
  onReset: () => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export function OptionsPanel({
  isOpen,
  settings,
  onChange,
  onReset,
  onCancel,
  onConfirm,
}: OptionsPanelProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
      } else if (e.key === 'Enter') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'SELECT' && tag !== 'BUTTON') {
          e.preventDefault();
          onConfirm();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel, onConfirm]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="options-panel-title"
    >
      <div
        className="w-[92vw] max-w-[460px] rounded-[14px] border border-white/10 bg-[#1c1c1e]/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl"
      >
        <h2
          id="options-panel-title"
          className="mb-5 text-[15px] font-semibold tracking-tight text-zinc-100"
        >
          Mercedes-Benz Screensaver Options
        </h2>

        <div className="grid grid-cols-[auto_1fr_54px] items-center gap-y-4">
          {/* 1. Lighting Motif */}
          <label
            htmlFor="lighting-motif"
            className="pr-3 text-right text-[13px] font-medium text-zinc-200"
          >
            Lighting Motif:
          </label>
          <div className="relative col-span-2">
            <select
              id="lighting-motif"
              value={settings.lightingMotif}
              onChange={(e) =>
                onChange({
                  ...settings,
                  lightingMotif: e.target.value as LightingMotifId,
                })
              }
              className="w-full appearance-none rounded-lg border border-white/10 bg-[#2c2c2e] py-1.5 pl-3 pr-8 text-[13px] text-zinc-100 outline-none transition focus:border-[#0A84FF]"
            >
              {Object.values(LIGHTING_MOTIFS).map((motif) => (
                <option key={motif.id} value={motif.id} className="bg-[#1c1c1e] text-zinc-100">
                  {motif.label}
                </option>
              ))}
            </select>
            <ChevronsUpDown
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400"
            />
          </div>

          {/* 2. Logo Size */}
          <TickSlider
            id="logo-size"
            label="Logo Size"
            value={settings.logoSize}
            min={0.25}
            max={1.5}
            step={0.05}
            onChange={(logoSize) => onChange({ ...settings, logoSize })}
          />

          {/* 3. Rotation Speed */}
          <TickSlider
            id="rotation-speed"
            label="Rotation Speed"
            value={settings.rotationSpeed}
            min={0}
            max={2.0}
            step={0.05}
            onChange={(rotationSpeed) => onChange({ ...settings, rotationSpeed })}
          />

          {/* 4. Rotation Direction */}
          <span className="pr-3 text-right text-[13px] font-medium text-zinc-200">
            Rotation Direction:
          </span>
          <div
            className="col-span-2 grid grid-cols-2 rounded-lg border border-white/10 bg-[#2c2c2e] p-0.5"
            role="group"
            aria-label="Rotation Direction"
          >
            <button
              type="button"
              onClick={() => onChange({ ...settings, rotationDirection: 'clockwise' })}
              className={`rounded-[6px] py-1 text-[12px] font-medium transition ${
                settings.rotationDirection === 'clockwise'
                  ? 'bg-[#0A84FF] text-white shadow-sm'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Clockwise
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...settings, rotationDirection: 'anti-clockwise' })}
              className={`rounded-[6px] py-1 text-[12px] font-medium transition ${
                settings.rotationDirection === 'anti-clockwise'
                  ? 'bg-[#0A84FF] text-white shadow-sm'
                  : 'text-zinc-300 hover:text-white'
              }`}
            >
              Anti-Clockwise
            </button>
          </div>

          {/* 5. Light Intensity */}
          <TickSlider
            id="light-intensity"
            label="Light Intensity"
            value={settings.lightIntensity}
            min={0}
            max={2.5}
            step={0.05}
            onChange={(lightIntensity) => onChange({ ...settings, lightIntensity })}
          />

          {/* 6. Sparkle Intensity */}
          <TickSlider
            id="sparkle-intensity"
            label="Sparkle Intensity"
            value={settings.sparkleIntensity}
            min={0}
            max={2.0}
            step={0.05}
            onChange={(sparkleIntensity) => onChange({ ...settings, sparkleIntensity })}
          />

          {/* 7. Telemetry HUD */}
          <span className="pr-3 text-right text-[13px] font-medium text-zinc-200">
            Telemetry HUD:
          </span>
          <div className="col-span-2 flex items-center justify-between">
            <span className="text-[12px] text-zinc-400">Show Live Stats (Top-Left)</span>
            <button
              type="button"
              role="switch"
              aria-checked={settings.showTelemetry}
              aria-label="Show FPS and Memory indicators"
              onClick={() => onChange({ ...settings, showTelemetry: !settings.showTelemetry })}
              className={`relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full transition-colors ${
                settings.showTelemetry ? 'bg-[#0A84FF]' : 'bg-[#3a3a3c]'
              }`}
            >
              <span
                className={`inline-block h-[18px] w-[18px] transform rounded-full bg-white shadow transition-transform ${
                  settings.showTelemetry ? 'translate-x-[20px]' : 'translate-x-[2px]'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg bg-[#2c2c2e] px-3.5 py-1.5 text-[13px] font-medium text-zinc-200 transition hover:bg-[#3a3a3c]"
          >
            Reset
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg bg-[#2c2c2e] px-4 py-1.5 text-[13px] font-medium text-zinc-200 transition hover:bg-[#3a3a3c]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="rounded-lg bg-[#0A84FF] px-5 py-1.5 text-[13px] font-medium text-white transition hover:bg-[#1e8eff]"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
