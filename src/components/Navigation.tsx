import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  LayoutGrid,
  StickyNote,
  BookOpen,
  Timer,
  RotateCcw,
  Atom,
} from 'lucide-react';
import { motion } from 'framer-motion';
import LanguageToggle from './LanguageToggle';
import ProgressBar from './ProgressBar';
import { useLanguage } from '../hooks/useLanguage';

interface TopProps {
  onOverview: () => void;
  onNotes: () => void;
  onReferences: () => void;
  onFullscreen: () => void;
  onTimerToggle: () => void;
  isFullscreen: boolean;
  hideForIdle: boolean;
}

export function TopNavigation({
  onOverview,
  onNotes,
  onReferences,
  onFullscreen,
  onTimerToggle,
  isFullscreen,
  hideForIdle,
}: TopProps) {
  const { t } = useLanguage();
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-40 transition-opacity duration-500 ${
        hideForIdle ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center justify-between px-5 md:px-8 py-4">
        <div className="flex items-center gap-3">
          <Atom className="w-5 h-5 text-accentCyan" strokeWidth={1.5} />
          <div className="leading-tight">
            <div className="font-display text-sm md:text-base tracking-wide text-ink">
              {t.meta.brand}
            </div>
            <div className="label-tiny">{t.meta.projectLabel}</div>
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <IconButton label={t.controls.notes} onClick={onNotes}>
            <StickyNote className="w-4 h-4" />
          </IconButton>
          <IconButton label={t.controls.references} onClick={onReferences}>
            <BookOpen className="w-4 h-4" />
          </IconButton>
          <IconButton label={t.controls.timer} onClick={onTimerToggle}>
            <Timer className="w-4 h-4" />
          </IconButton>
          <IconButton label={t.controls.overview} onClick={onOverview}>
            <LayoutGrid className="w-4 h-4" />
          </IconButton>
          <IconButton
            label={isFullscreen ? t.controls.exitFullscreen : t.controls.fullscreen}
            onClick={onFullscreen}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </IconButton>
          <div className="ml-2">
            <LanguageToggle />
          </div>
        </div>
      </div>
    </motion.header>
  );
}

interface BottomProps {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onJump: (i: number) => void;
  hideForIdle: boolean;
}

export function BottomNavigation({
  index,
  total,
  onPrev,
  onNext,
  onJump,
  hideForIdle,
}: BottomProps) {
  const { t } = useLanguage();
  return (
    <motion.footer
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
      className={`fixed bottom-0 inset-x-0 z-40 transition-opacity duration-500 ${
        hideForIdle ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center gap-3 px-5 md:px-8 py-4">
        <button
          onClick={onPrev}
          disabled={index === 0}
          aria-label={t.controls.previous}
          className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-muted hover:text-ink hover:border-accentCyan/40 disabled:opacity-30 disabled:cursor-not-allowed transition"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <ProgressBar index={index} total={total} onJump={onJump} />

        <div className="font-mono text-xs text-muted whitespace-nowrap tabular-nums">
          <span className="text-accentCyan">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="mx-1 text-white/40">/</span>
          <span>{String(total).padStart(2, '0')}</span>
        </div>

        <button
          onClick={onNext}
          disabled={index === total - 1}
          aria-label={t.controls.next}
          className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-muted hover:text-ink hover:border-accentCyan/40 disabled:opacity-30 disabled:cursor-not-allowed transition"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.footer>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="w-9 h-9 rounded-full flex items-center justify-center text-muted hover:text-ink hover:bg-white/5 transition"
    >
      {children}
    </button>
  );
}

// Simple presenter timer shown in top-left corner
export function PresenterTimer({
  visible,
  onClose,
  onReset,
}: {
  visible: boolean;
  onClose: () => void;
  onReset: () => void;
}) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [running]);

  if (!visible) return null;
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="fixed top-20 left-5 md:left-8 z-40 glass rounded-full px-4 py-2 flex items-center gap-3">
      <span className="font-mono text-sm text-accentCyan tabular-nums">
        {mm}:{ss}
      </span>
      <button
        onClick={() => setRunning((r) => !r)}
        className="text-xs text-muted hover:text-ink"
      >
        {running ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={() => {
          setRunning(false);
          setSeconds(0);
        }}
        aria-label="Reset timer"
        className="text-muted hover:text-ink"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
      <button onClick={onClose} className="text-muted hover:text-ink text-xs">
        ×
      </button>
    </div>
  );
}
