import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getTopCandidates } from '../data/candidates';
import { ALLELES } from '../data/alleles';

export default function Slide08Candidates() {
  const { t } = useLanguage();
  const s = t.slides.s08;
  const candidates = getTopCandidates(3);
  const [idx, setIdx] = useState(0);
  const active = candidates[idx];

  return (
    <div className="relative w-full h-full px-6 md:px-12 lg:px-20 pt-20 pb-24">
      <div className="dot-grid absolute inset-0 opacity-[0.06] pointer-events-none" />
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
            className="font-display text-3xl md:text-4xl xl:text-5xl text-ink mb-6"
          >
            {s.title}
          </motion.h2>
        </div>

        {!active ? (
          <div className="flex-1 glass rounded-lg p-8 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-full border border-dashed border-accentCyan/40 flex items-center justify-center mb-5">
              <span className="w-2 h-2 rounded-full bg-accentCyan/60" />
            </div>
            <div className="font-display text-xl text-ink mb-2">{s.pending}</div>
            <p className="text-sm text-muted max-w-md mb-6">{s.pendingBody}</p>
            <div className="flex items-center gap-2 text-xs text-muted/80 max-w-lg text-left">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-accentViolet" />
              <span>{s.disclaimer}</span>
            </div>
          </div>
        ) : (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
            {/* Candidate cards */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {candidates.map((c, i) => (
                <button
                  key={c.sequence}
                  onClick={() => setIdx(i)}
                  className={`text-left rounded-lg p-4 border transition ${
                    i === idx
                      ? 'border-accentCyan/60 bg-accentCyan/[0.06]'
                      : 'border-white/10 bg-white/[0.02] hover:border-accentCyan/30'
                  }`}
                >
                  <div className="label-tiny mb-1">
                    {s.sequence} {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-lg text-ink tracking-widest">
                    {c.sequence}
                  </div>
                </button>
              ))}
            </div>

            {/* Selected details */}
            <div className="lg:col-span-8 glass rounded-lg p-6 flex-1 min-h-0 flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col"
                >
                  <div className="label-tiny mb-3">{s.sequence}</div>
                  <div className="font-mono text-4xl md:text-5xl text-accentCyan tracking-[0.15em] mb-6">
                    {active.sequence}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    <Stat label={s.score} value={active.syfpeithiScore ?? '—'} />
                    <Stat
                      label={s.percentile}
                      value={
                        active.iedbPercentileRank !== null
                          ? active.iedbPercentileRank.toFixed(2)
                          : '—'
                      }
                    />
                    <Stat
                      label={s.alleles}
                      value={active.alleles
                        .map((id) => ALLELES.find((a) => a.id === id)?.name ?? id)
                        .join(', ')}
                      small
                    />
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="label-tiny mb-2">{s.rationale}</div>
                    <ul className="space-y-1.5 text-sm text-ink/85">
                      {s.rationalePoints.map((p, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-accentCyan shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  small,
}: {
  label: string;
  value: string | number;
  small?: boolean;
}) {
  return (
    <div>
      <div className="label-tiny mb-1">{label}</div>
      <div
        className={`font-mono ${small ? 'text-sm md:text-base' : 'text-2xl md:text-3xl'} text-ink`}
      >
        {value}
      </div>
    </div>
  );
}
