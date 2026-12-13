import { describe, it, expect, beforeEach } from 'vitest';
import {
  DEFAULT_SETTINGS,
  LIGHTING_MOTIFS,
  loadSettings,
  saveSettings,
  STORAGE_KEY,
  type ScreensaverSettings,
} from './settings';

describe('settings', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('defines spec-compliant default settings', () => {
    expect(DEFAULT_SETTINGS).toEqual({
      lightingMotif: 'classic-silver',
      logoSize: 0.5,
      rotationSpeed: 0.6,
      rotationDirection: 'anti-clockwise',
      lightIntensity: 1.25,
      sparkleIntensity: 0.75,
      showTelemetry: false,
    });
  });

  it('defines all nine luxury automotive lighting motifs', () => {
    expect(Object.keys(LIGHTING_MOTIFS)).toEqual([
      'classic-silver',
      'midnight-obsidian',
      'warm-platinum',
      'ice-blue-chrome',
      'showroom-spotlight',
      'maybach-champagne',
      'amg-night-studio',
      'eq-electric-horizon',
      'concours-gallery',
    ]);
  });

  it('persists and restores valid settings from localStorage', () => {
    const custom: ScreensaverSettings = {
      lightingMotif: 'maybach-champagne',
      logoSize: 1.1,
      rotationSpeed: 1.4,
      rotationDirection: 'clockwise',
      lightIntensity: 1.8,
      sparkleIntensity: 1.2,
      showTelemetry: true,
    };

    saveSettings(custom);
    expect(loadSettings()).toEqual(custom);
  });

  it('falls back to defaults when localStorage is corrupt or has invalid values', () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json');
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);

    localStorage.setItem(STORAGE_KEY, 'null');
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        lightingMotif: 'toString',
        logoSize: 99,
        rotationDirection: 'sideways',
        showTelemetry: 'yes',
      })
    );
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
  });
});
