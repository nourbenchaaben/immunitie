import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface Props {
  index: number;
  direction: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  children: React.ReactNode;
}

export default function SlideContainer({
  index,
  direction,
  total,
  onPrev,
  onNext,
  children,
}: Props) {
  const prefersReduced = useReducedMotion();
  const touchStart = useRef<number | null>(null);

  const variants = prefersReduced
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          opacity: 0,
          x: dir > 0 ? 80 : -80,
        }),
        center: {
          opacity: 1,
          x: 0,
        },
        exit: (dir: number) => ({
          opacity: 0,
          x: dir > 0 ? -80 : 80,
        }),
      };

  return (
    <div
      className="relative w-full h-full overflow-hidden slide-bg"
      onTouchStart={(e) => {
        if ((e.target as HTMLElement).closest('.protein-viewer')) return;
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const delta = touchStart.current - e.changedTouches[0].clientX;
        if (Math.abs(delta) > 60) {
          if (delta > 0) onNext();
          else onPrev();
        }
        touchStart.current = null;
      }}
    >
      {/*
       * Mount the incoming slide immediately instead of waiting for the
       * outgoing slide to finish. With `mode="wait"`, rapid navigation can
       * leave the exiting slide at opacity 0 while the latest slide is still
       * queued, which produces a blank presentation frame.
       */}
      <AnimatePresence mode="sync" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
