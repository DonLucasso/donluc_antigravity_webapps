import { useEffect, useRef } from 'react';
import { SceneManager, type TelemetryStats } from '../three/SceneManager';
import type { ScreensaverSettings } from '../types/settings';

interface ScreensaverCanvasProps {
  settings: ScreensaverSettings;
  isPlaying: boolean;
  showTelemetry: boolean;
  onTelemetry: (stats: TelemetryStats) => void;
}

export function ScreensaverCanvas({
  settings,
  isPlaying,
  showTelemetry,
  onTelemetry,
}: ScreensaverCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const managerRef = useRef<SceneManager | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const manager = new SceneManager(container, settings);
    managerRef.current = manager;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      manager.resize(entry.contentRect.width, entry.contentRect.height);
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      manager.dispose();
      managerRef.current = null;
    };
    // SceneManager is initialized once on mount and updated via dedicated effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    managerRef.current?.updateSettings(settings);
  }, [settings]);

  useEffect(() => {
    managerRef.current?.setPlaying(isPlaying);
  }, [isPlaying]);

  useEffect(() => {
    managerRef.current?.setTelemetryCallback(showTelemetry ? onTelemetry : null);
  }, [showTelemetry, onTelemetry]);

  return <div ref={containerRef} className="fixed inset-0 h-full w-full bg-black" />;
}
