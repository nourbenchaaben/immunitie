import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function Slide10Conclusion({ onRestart }: { onRestart: () => void }) {
  const { t } = useLanguage();
  const s = t.slides.s10;

  return (
    <div className="relative w-full h-full px-6 md:px-12 lg:px-20 pt-24 pb-24 overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-[0.06] pointer-events-none" />

      {/* Converging particles */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const startX = Math.cos(angle) * 500;
          const startY = Math.sin(angle) * 300;
          return (
            <motion.div
              key={i}
              initial={{ x: startX, y: startY, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: [0, 0.8, 0.2] }}
              transition={{ duration: 2.5 + i * 0.1, delay: i * 0.05, ease: 'easeOut' }}
              className="absolute left-1/2 top-1/2 w-1 h-1 rounded-full bg-accentCyan"
              style={{ boxShadow: '0 0 8px #FF8C42' }}
            />
          );
        })}
      </motion.div>

      <div className="relative max-w-6xl mx-auto h-full flex flex-col">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="label-tiny mb-3 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-accentCyan" />
            {s.label}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl xl:text-5xl text-ink mb-10"
          >
            {s.title}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="label-tiny mb-3 text-accentCyan">{s.findings.title}</div>
            <p className="text-sm text-ink/80 leading-relaxed">{s.findings.pending}</p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <div className="label-tiny mb-3 text-accentViolet">{s.limitations.title}</div>
            <ul className="space-y-2 text-sm text-ink/80">
              {s.limitations.points.map((p, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-accentViolet shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <div className="label-tiny mb-3 text-ink">{s.perspectives.title}</div>
            <ul className="space-y-2 text-sm text-ink/80">
              {s.perspectives.points.map((p, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-ink shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Final statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="flex-1 flex flex-col items-center justify-center text-center"
        >
          <div className="max-w-3xl">
            <p className="font-display text-2xl md:text-4xl text-ink leading-tight mb-8">
              <span className="bg-gradient-to-r from-accentCyan to-accentViolet bg-clip-text text-transparent">
                {s.finalStatement}
              </span>
            </p>
            <div className="flex items-center justify-center gap-6 text-2xl md:text-3xl font-display">
              <span className="text-ink">{s.thanks}</span>
              <span className="text-muted">·</span>
              <span className="text-accentCyan">{s.questions}</span>
            </div>
          </div>

          <button
            onClick={onRestart}
            className="mt-10 flex items-center gap-2 text-xs px-4 py-2 rounded-full border border-white/10 hover:border-accentCyan/40 text-muted hover:text-ink transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>
        </motion.div>
      </div>
    </div>
  );
}
