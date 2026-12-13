import { useCallback, useEffect, useRef, useState } from 'react';
import { OptionsPanel } from './components/OptionsPanel';
import { ScreensaverCanvas } from './components/ScreensaverCanvas';
import { TelemetryHud } from './components/TelemetryHud';
import { TopBar } from './components/TopBar';
import type { TelemetryStats } from './three/SceneManager';
import {
  DEFAULT_SETTINGS,
  loadSettings,
  saveSettings,
  type ScreensaverSettings,
} from './types/settings';

const INACTIVITY_HIDE_MS = 2500;

export function App() {
  const [settings, setSettings] = useState<ScreensaverSettings>(() => loadSettings());
  const [snapshot, setSnapshot] = useState<ScreensaverSettings | null>(null);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isControlsVisible, setIsControlsVisible] = useState(true);
  const [telemetry, setTelemetry] = useState<TelemetryStats | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHideInFullscreen = useCallback(() => {
    clearHideTimer();
    if (!document.fullscreenElement) {
      setIsControlsVisible(true);
      return;
    }
    setIsControlsVisible(true);
    hideTimerRef.current = window.setTimeout(() => {
      setIsControlsVisible(false);
    }, INACTIVITY_HIDE_MS);
  }, [clearHideTimer]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (active) {
        setIsOptionsOpen(false);
        scheduleHideInFullscreen();
      } else {
        clearHideTimer();
        setIsControlsVisible(true);
      }
    };

    const onMouseMove = () => {
      if (document.fullscreenElement) {
        scheduleHideInFullscreen();
      }
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('mousemove', onMouseMove);
      clearHideTimer();
    };
  }, [clearHideTimer, scheduleHideInFullscreen]);

  const handleOpenOptions = () => {
    setSnapshot({ ...settings });
    setIsOptionsOpen(true);
  };

  const handleReset = () => {
    setSettings({ ...DEFAULT_SETTINGS });
  };

  const handleCancel = useCallback(() => {
    if (snapshot) {
      setSettings(snapshot);
    }
    setSnapshot(null);
    setIsOptionsOpen(false);
  }, [snapshot]);

  const handleConfirm = useCallback(() => {
    saveSettings(settings);
    setSnapshot(null);
    setIsOptionsOpen(false);
  }, [settings]);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen rejections if blocked by browser policy
    }
  };

  return (
    <main
      className={`relative h-full w-full overflow-hidden bg-black ${
        isFullscreen && !isControlsVisible ? 'cursor-none' : 'cursor-default'
      }`}
    >
      <ScreensaverCanvas
        settings={settings}
        isPlaying={isPlaying}
        showTelemetry={settings.showTelemetry}
        onTelemetry={setTelemetry}
      />

      <TelemetryHud
        visible={!isFullscreen || isControlsVisible}
        show={settings.showTelemetry}
        isPlaying={isPlaying}
        settings={settings}
        telemetry={settings.showTelemetry ? telemetry : null}
      />

      <TopBar
        visible={!isFullscreen || isControlsVisible}
        isPlaying={isPlaying}
        isFullscreen={isFullscreen}
        onOpenOptions={handleOpenOptions}
        onTogglePlay={() => setIsPlaying((prev) => !prev)}
        onToggleFullscreen={handleToggleFullscreen}
      />

      <OptionsPanel
        isOpen={isOptionsOpen}
        settings={settings}
        onChange={setSettings}
        onReset={handleReset}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    </main>
  );
}
