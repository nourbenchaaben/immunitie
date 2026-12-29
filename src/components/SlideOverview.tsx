import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SLIDES } from '../data/presentation';

interface Props {
  visible: boolean;
  currentIndex: number;
  onSelect: (i: number) => void;
  onClose: () => void;
}

export default function SlideOverview({ visible, currentIndex, onSelect, onClose }: Props) {
  const { t } = useLanguage();
  const titles: Array<{ label: string; title: string }> = [
    { label: t.slides.s01.label, title: t.slides.s01.title },
    { label: t.slides.s02.label, title: t.slides.s02.title },
    { label: t.slides.s03.label, title: t.slides.s03.title },
    { label: t.slides.s04.label, title: t.slides.s04.title },
    { label: t.slides.s05.label, title: t.slides.s05.title },
    { label: t.slides.s06.label, title: t.slides.s06.title },
    { label: t.slides.s07.label, title: t.slides.s07.title },
    { label: t.slides.s08.label, title: t.slides.s08.title },
    { label: t.slides.s09.label, title: t.slides.s09.title },
    { label: t.slides.s10.label, title: t.slides.s10.title },
  ];
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md overflow-y-auto"
        >
          <div className="min-h-full flex flex-col px-6 md:px-10 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="label-tiny mb-1">{t.overview.title}</div>
                <h2 className="font-display text-2xl md:text-3xl text-ink">
                  {t.meta.brand}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label={t.controls.close}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted hover:text-ink hover:border-accentCyan/40 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {titles.map((s, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.35 }}
                  onClick={() => onSelect(i)}
                  className={`text-left group relative rounded-lg border transition-all duration-300 overflow-hidden aspect-[16/9] p-5 flex flex-col justify-between ${
                    i === currentIndex
                      ? 'border-accentCyan/60 bg-accentCyan/[0.05]'
                      : 'border-white/10 bg-white/[0.02] hover:border-accentCyan/30'
                  }`}
                >
                  <div className="dot-grid absolute inset-0 opacity-20" />
                  <div className="relative">
                    <div className="label-tiny">{s.label}</div>
                  </div>
                  <div className="relative">
                    <div className="font-display text-base md:text-lg text-ink leading-tight">
                      {s.title}
                    </div>
                    <div className="mt-2 font-mono text-[10px] text-muted">
                      {SLIDES[i].durationSec}s
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
