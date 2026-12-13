import { Maximize2, Minimize2, Pause, Play, SlidersHorizontal } from 'lucide-react';

interface TopBarProps {
  visible: boolean;
  isPlaying: boolean;
  isFullscreen: boolean;
  onOpenOptions: () => void;
  onTogglePlay: () => void;
  onToggleFullscreen: () => void;
}

export function TopBar({
  visible,
  isPlaying,
  isFullscreen,
  onOpenOptions,
  onTogglePlay,
  onToggleFullscreen,
}: TopBarProps) {
  return (
    <div
      className={`fixed right-4 top-4 z-20 flex items-center gap-2 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >

      <button
        type="button"
        onClick={onOpenOptions}
        aria-label="Options"
        title="Options"
        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1c1c1e]/80 px-3 py-1.5 text-[12px] font-medium text-zinc-200 backdrop-blur-md transition hover:border-white/20 hover:bg-[#2c2c2e]"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        <span>Options</span>
      </button>

      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause' : 'Play'}
        title={isPlaying ? 'Pause' : 'Play'}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#1c1c1e]/80 text-zinc-200 backdrop-blur-md transition hover:border-white/20 hover:bg-[#2c2c2e]"
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>

      <button
        type="button"
        onClick={onToggleFullscreen}
        aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#1c1c1e]/80 text-zinc-200 backdrop-blur-md transition hover:border-white/20 hover:bg-[#2c2c2e]"
      >
        {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
