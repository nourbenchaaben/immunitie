import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SLIDES } from '../data/presentation';

interface Props {
  visible: boolean;
  index: number;
  onClose: () => void;
}

export default function SpeakerNotes({ visible, index, onClose }: Props) {
  const { t } = useLanguage();
  const notesArr = [
    t.slides.s01.notes,
    t.slides.s02.notes,
    t.slides.s03.notes,
    t.slides.s04.notes,
    t.slides.s05.notes,
    t.slides.s06.notes,
    t.slides.s07.notes,
    t.slides.s08.notes,
    t.slides.s09.notes,
    t.slides.s10.notes,
  ];
  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ x: 340, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 340, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          className="fixed top-20 right-4 z-40 w-[320px] max-h-[60vh] overflow-y-auto thin-scroll glass rounded-lg p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="label-tiny">{t.notes.title}</div>
            <button
              onClick={onClose}
              aria-label={t.controls.close}
              className="text-muted hover:text-ink"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="text-sm text-ink/90 leading-relaxed">{notesArr[index]}</div>
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-muted">
            <span>{t.notes.duration}</span>
            <span className="text-accentCyan">{SLIDES[index].durationSec}s</span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
