export type LightingMotifId =
  | 'classic-silver'
  | 'midnight-obsidian'
  | 'warm-platinum'
  | 'ice-blue-chrome'
  | 'showroom-spotlight'
  | 'maybach-champagne'
  | 'amg-night-studio'
  | 'eq-electric-horizon'
  | 'concours-gallery'
  | 'emerald-racing-satin'
  | 'bespoke-rose-bronze'
  | 'selenite-magno-graphite';

export type RotationDirection = 'clockwise' | 'anti-clockwise';

export interface ScreensaverSettings {
  lightingMotif: LightingMotifId;
  logoSize: number;
  rotationSpeed: number;
  rotationDirection: RotationDirection;
  lightIntensity: number;
  sparkleIntensity: number;
  showTelemetry: boolean;
}

export interface StudioPanelConfig {
  color: string;
  intensity: number;
  position: [number, number, number];
  scale: [number, number, number];
}

export interface LightingMotifConfig {
  id: LightingMotifId;
  label: string;
  keyColor: string;
  keyIntensity: number;
  rimColor: string;
  rimIntensity: number;
  baseMetalColor: string;
  roughness: number;
  baseEnvIntensity: number;
  panels: StudioPanelConfig[];
}

export const DEFAULT_SETTINGS: ScreensaverSettings = {
  lightingMotif: 'classic-silver',
  logoSize: 0.5,
  rotationSpeed: 0.6,
  rotationDirection: 'anti-clockwise',
  lightIntensity: 1.25,
  sparkleIntensity: 0.75,
  showTelemetry: false,
};

export const LIGHTING_MOTIFS: Record<LightingMotifId, LightingMotifConfig> = {
  'classic-silver': {
    id: 'classic-silver',
    label: 'Classic Silver Studio',
    keyColor: '#E4EEFC',
    keyIntensity: 2.15,
    rimColor: '#98BFEF',
    rimIntensity: 0.95,
    baseMetalColor: '#F3F6FA',
    roughness: 0.13,
    baseEnvIntensity: 1.15,
    panels: [
      { color: '#E4EEFC', intensity: 4.0, position: [6, 7, 5], scale: [10, 5, 1] },
      { color: '#8BB4EC', intensity: 1.8, position: [-7, -2, -6], scale: [8, 4, 1] },
      { color: '#D6E4F8', intensity: 2.2, position: [0, 9, -4], scale: [12, 2.8, 1] },
    ],
  },
  'midnight-obsidian': {
    id: 'midnight-obsidian',
    label: 'Midnight Obsidian',
    keyColor: '#9BB6D6',
    keyIntensity: 1.55,
    rimColor: '#5B86B8',
    rimIntensity: 1.45,
    baseMetalColor: '#CBD5E1',
    roughness: 0.15,
    baseEnvIntensity: 0.88,
    panels: [
      { color: '#789ECE', intensity: 2.6, position: [7, 5, -5], scale: [3.5, 10, 1] },
      { color: '#4B6B94', intensity: 2.2, position: [-7, -3, -5], scale: [3, 9, 1] },
    ],
  },
  'warm-platinum': {
    id: 'warm-platinum',
    label: 'Warm Platinum',
    keyColor: '#FFF1DE',
    keyIntensity: 2.25,
    rimColor: '#F2D09B',
    rimIntensity: 1.05,
    baseMetalColor: '#FAF4EC',
    roughness: 0.13,
    baseEnvIntensity: 1.2,
    panels: [
      { color: '#FFF1DE', intensity: 4.1, position: [6, 7, 5], scale: [10, 5.5, 1] },
      { color: '#EBC894', intensity: 1.9, position: [-6, -2, -6], scale: [9, 4.5, 1] },
      { color: '#FFF8EE', intensity: 2.0, position: [-5, 6, 4], scale: [6, 3.5, 1] },
    ],
  },
  'ice-blue-chrome': {
    id: 'ice-blue-chrome',
    label: 'Ice Blue Chrome',
    keyColor: '#B2D6FF',
    keyIntensity: 2.45,
    rimColor: '#66B2FF',
    rimIntensity: 1.35,
    baseMetalColor: '#EDF6FF',
    roughness: 0.11,
    baseEnvIntensity: 1.28,
    panels: [
      { color: '#B2D6FF', intensity: 4.6, position: [6, 6, 5], scale: [9, 5.5, 1] },
      { color: '#5EA8FF', intensity: 2.7, position: [-7, -2, -5], scale: [8, 5, 1] },
      { color: '#E4F2FF', intensity: 2.9, position: [0, 9, 0], scale: [12, 2.8, 1] },
    ],
  },
  'showroom-spotlight': {
    id: 'showroom-spotlight',
    label: 'Showroom Spotlight',
    keyColor: '#FFFFFF',
    keyIntensity: 2.95,
    rimColor: '#D6E2F0',
    rimIntensity: 1.15,
    baseMetalColor: '#FFFFFF',
    roughness: 0.11,
    baseEnvIntensity: 1.3,
    panels: [
      { color: '#FFFFFF', intensity: 5.2, position: [2, 9, 4], scale: [7, 6.5, 1] },
      { color: '#C8D8EC', intensity: 2.2, position: [-7, -3, -5], scale: [9, 4, 1] },
      { color: '#F5F8FC', intensity: 2.3, position: [7, -4, -3], scale: [6, 3.5, 1] },
    ],
  },
  'maybach-champagne': {
    id: 'maybach-champagne',
    label: 'Maybach Champagne Gold',
    keyColor: '#F7E1B5',
    keyIntensity: 2.35,
    rimColor: '#C99A4E',
    rimIntensity: 1.25,
    baseMetalColor: '#F8ECD7',
    roughness: 0.11,
    baseEnvIntensity: 1.22,
    panels: [
      { color: '#F7E1B5', intensity: 4.3, position: [6, 7, 5], scale: [9.5, 5, 1] },
      { color: '#C99A4E', intensity: 2.4, position: [-7, -2, -5], scale: [7, 4.5, 1] },
      { color: '#FFF5E1', intensity: 2.5, position: [0, 9, -2], scale: [11, 2.5, 1] },
    ],
  },
  'amg-night-studio': {
    id: 'amg-night-studio',
    label: 'AMG Night Studio',
    keyColor: '#E6EDF7',
    keyIntensity: 2.1,
    rimColor: '#D94336',
    rimIntensity: 1.2,
    baseMetalColor: '#C8D0DA',
    roughness: 0.12,
    baseEnvIntensity: 1.05,
    panels: [
      { color: '#E6EDF7', intensity: 4.2, position: [0, 8.5, 4], scale: [12, 2.2, 1] },
      { color: '#8FA3BD', intensity: 1.7, position: [7, -1, -5], scale: [4, 8, 1] },
      { color: '#D94336', intensity: 2.1, position: [-7, -3, -6], scale: [5, 3, 1] },
    ],
  },
  'eq-electric-horizon': {
    id: 'eq-electric-horizon',
    label: 'EQ Electric Horizon',
    keyColor: '#E8F7FF',
    keyIntensity: 2.3,
    rimColor: '#38BDF8',
    rimIntensity: 1.5,
    baseMetalColor: '#EEF8FF',
    roughness: 0.1,
    baseEnvIntensity: 1.28,
    panels: [
      { color: '#E8F7FF', intensity: 4.4, position: [5, 7, 5], scale: [10, 4, 1] },
      { color: '#38BDF8', intensity: 3.1, position: [-7, 0, -5], scale: [8, 3.5, 1] },
      { color: '#7DD3FC', intensity: 2.2, position: [0, -7, -4], scale: [11, 2.2, 1] },
    ],
  },
  'concours-gallery': {
    id: 'concours-gallery',
    label: "Concours d'Elegance",
    keyColor: '#F8FAFC',
    keyIntensity: 2.5,
    rimColor: '#CBD5E1',
    rimIntensity: 1.1,
    baseMetalColor: '#F8FAFC',
    roughness: 0.12,
    baseEnvIntensity: 1.25,
    panels: [
      { color: '#F8FAFC', intensity: 4.4, position: [4, 9, 3], scale: [11, 3.5, 1] },
      { color: '#E2E8F0', intensity: 3.2, position: [-5, 8, 2], scale: [9, 3, 1] },
      { color: '#94A3B8', intensity: 1.5, position: [0, -8, -4], scale: [12, 4, 1] },
    ],
  },
  'emerald-racing-satin': {
    id: 'emerald-racing-satin',
    label: 'Emerald Racing Satin',
    keyColor: '#DDF4E8',
    keyIntensity: 2.2,
    rimColor: '#1E8A5E',
    rimIntensity: 1.45,
    baseMetalColor: '#E5F2EC',
    roughness: 0.15,
    baseEnvIntensity: 1.18,
    panels: [
      { color: '#DDF4E8', intensity: 3.9, position: [6, 7, 5], scale: [9.5, 4.5, 1] },
      { color: '#1E8A5E', intensity: 2.9, position: [-7, -1, -5], scale: [8, 4.5, 1] },
      { color: '#74C69D', intensity: 1.8, position: [0, 9, -3], scale: [11, 2.5, 1] },
    ],
  },
  'bespoke-rose-bronze': {
    id: 'bespoke-rose-bronze',
    label: 'Bespoke Rose Bronze',
    keyColor: '#F6D6C8',
    keyIntensity: 2.3,
    rimColor: '#B86B52',
    rimIntensity: 1.35,
    baseMetalColor: '#F7E3DA',
    roughness: 0.11,
    baseEnvIntensity: 1.22,
    panels: [
      { color: '#F6D6C8', intensity: 4.2, position: [6, 7, 5], scale: [9.5, 5, 1] },
      { color: '#B86B52', intensity: 2.6, position: [-7, -2, -5], scale: [7.5, 4.5, 1] },
      { color: '#FFEBE2', intensity: 2.3, position: [0, 9, -2], scale: [11, 2.5, 1] },
    ],
  },
  'selenite-magno-graphite': {
    id: 'selenite-magno-graphite',
    label: 'Selenite Magno Graphite',
    keyColor: '#DCE3EC',
    keyIntensity: 2.15,
    rimColor: '#64748B',
    rimIntensity: 1.3,
    baseMetalColor: '#9EA7B3',
    roughness: 0.21,
    baseEnvIntensity: 1.05,
    panels: [
      { color: '#DCE3EC', intensity: 3.8, position: [0, 8.5, 4], scale: [12, 2.6, 1] },
      { color: '#64748B', intensity: 2.3, position: [-7, -2, -5], scale: [8, 5, 1] },
      { color: '#94A3B8', intensity: 1.9, position: [7, -1, -5], scale: [6, 6, 1] },
    ],
  },
};

export const STORAGE_KEY = 'mercedes-screensaver-settings-v1';

function sanitizeNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  if (value < min || value > max) return fallback;
  return value;
}

export function loadSettings(): ScreensaverSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ...DEFAULT_SETTINGS };
    }

    const record = parsed as Record<string, unknown>;

    const motif: LightingMotifId =
      typeof record.lightingMotif === 'string' && Object.hasOwn(LIGHTING_MOTIFS, record.lightingMotif)
        ? (record.lightingMotif as LightingMotifId)
        : DEFAULT_SETTINGS.lightingMotif;

    const direction: RotationDirection =
      record.rotationDirection === 'clockwise' || record.rotationDirection === 'anti-clockwise'
        ? record.rotationDirection
        : DEFAULT_SETTINGS.rotationDirection;

    return {
      lightingMotif: motif,
      logoSize: sanitizeNumber(record.logoSize, 0.25, 1.5, DEFAULT_SETTINGS.logoSize),
      rotationSpeed: sanitizeNumber(record.rotationSpeed, 0, 2.0, DEFAULT_SETTINGS.rotationSpeed),
      rotationDirection: direction,
      lightIntensity: sanitizeNumber(record.lightIntensity, 0, 2.5, DEFAULT_SETTINGS.lightIntensity),
      sparkleIntensity: sanitizeNumber(record.sparkleIntensity, 0, 1.0, DEFAULT_SETTINGS.sparkleIntensity),
      showTelemetry:
        typeof record.showTelemetry === 'boolean'
          ? record.showTelemetry
          : DEFAULT_SETTINGS.showTelemetry,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: ScreensaverSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}
