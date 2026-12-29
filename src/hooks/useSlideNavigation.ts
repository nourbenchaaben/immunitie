import { useCallback, useEffect, useState } from 'react';

interface Options {
  total: number;
  onOverviewToggle?: () => void;
  onNotesToggle?: () => void;
  onReferencesToggle?: () => void;
  onFullscreenToggle?: () => void;
}

export function useSlideNavigation({
  total,
  onOverviewToggle,
  onNotesToggle,
  onReferencesToggle,
  onFullscreenToggle,
}: Options) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= total) return;
      setDirection(next > index ? 1 : -1);
      setIndex(next);
    },
    [index, total],
  );

  const next = useCallback(() => {
    if (index < total - 1) {
      setDirection(1);
      setIndex(index + 1);
    }
  }, [index, total]);

  const prev = useCallback(() => {
    if (index > 0) {
      setDirection(-1);
      setIndex(index - 1);
    }
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || target.isContentEditable) return;
        if (target.closest('.protein-viewer')) return;
      }
      switch (e.key) {
        case 'ArrowRight':
          e.preventDefault();
          next();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          prev();
          break;
        case ' ':
          e.preventDefault();
          next();
          break;
        case 'Home':
          e.preventDefault();
          go(0);
          break;
        case 'End':
          e.preventDefault();
          go(total - 1);
          break;
        case 'o':
        case 'O':
          onOverviewToggle?.();
          break;
        case 'n':
        case 'N':
          onNotesToggle?.();
          break;
        case 'r':
        case 'R':
          onReferencesToggle?.();
          break;
        case 'f':
        case 'F':
          onFullscreenToggle?.();
          break;
        case 'Escape':
          onOverviewToggle?.();
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, go, total, onOverviewToggle, onNotesToggle, onReferencesToggle, onFullscreenToggle]);

  return { index, direction, next, prev, go };
}
