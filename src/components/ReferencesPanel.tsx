import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { REFERENCES } from '../data/references';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function ReferencesPanel({ visible, onClose }: Props) {
  const { t } = useLanguage();
  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ x: 380, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 380, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          className="fixed top-20 right-4 z-40 w-[360px] max-h-[70vh] overflow-y-auto thin-scroll glass rounded-lg p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="label-tiny">{t.references.title}</div>
            <button
              onClick={onClose}
              aria-label={t.controls.close}
              className="text-muted hover:text-ink"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <ul className="space-y-3">
            {REFERENCES.map((r, i) => (
              <li key={i}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="block group rounded-md p-3 hover:bg-white/[0.03] transition"
                >
                  <div className="flex items-between gap-2">
                    <div className="font-display text-sm text-ink group-hover:text-accentCyan transition">
                      {r.title}
                    </div>
                    <ExternalLink className="w-3 h-3 text-muted group-hover:text-accentCyan shrink-0 mt-0.5" />
                  </div>
                  <div className="text-xs text-muted mt-1 leading-snug">{r.description}</div>
                  <div className="font-mono text-[10px] text-muted/70 mt-1.5">{r.source}</div>
                </a>
              </li>
            ))}
          </ul>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
