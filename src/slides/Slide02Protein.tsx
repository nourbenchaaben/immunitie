import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';
import ProteinViewer from '../components/ProteinViewer';
import { useLanguage } from '../hooks/useLanguage';

export default function Slide02Protein() {
  const { t } = useLanguage();
  const s = t.slides.s02;
  const [whyOpen, setWhyOpen] = useState(false);

  return (
    <div className="relative w-full h-full px-6 md:px-12 lg:px-20 pt-20 pb-24">
      <div className="dot-grid absolute inset-0 opacity-[0.06] pointer-events-none" />
      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 h-full">
        {/* Left column */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="label-tiny mb-6 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-accentCyan" />
            {s.label}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl xl:text-5xl text-ink leading-[1.05] mb-8"
          >
            Gag p24 —{' '}
            <span className="text-accentCyan">The Viral Capsid</span>
          </motion.h2>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-3 mb-8"
          >
            {s.bullets.map((b, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                className="text-sm md:text-base text-ink/85 flex items-start gap-3"
              >
                <span className="mt-2 w-1 h-1 rounded-full bg-accentCyan shrink-0" />
                {b}
              </motion.li>
            ))}
          </motion.ul>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            onClick={() => setWhyOpen((v) => !v)}
            className="flex items-center gap-2 text-sm text-accentCyan hover:text-ink transition w-fit"
          >
            <Info className="w-4 h-4" />
            {s.why}
          </motion.button>

          <AnimatePresence>
            {whyOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <p className="mt-4 text-sm text-muted leading-relaxed border-l-2 border-accentCyan/40 pl-4">
                  {s.whyBody}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mini schematic */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-10 hidden lg:block"
          >
            <div className="label-tiny mb-3">{s.schematic}</div>
            <svg viewBox="0 0 200 80" className="w-full max-w-[300px]">
              <circle cx="40" cy="40" r="38" fill="none" stroke="#94A3B8" strokeOpacity="0.3" />
              <circle cx="40" cy="40" r="26" fill="#FF8C42" fillOpacity="0.15" stroke="#FF8C42" strokeOpacity="0.5" />
              <polygon points="32,30 48,30 54,40 48,50 32,50 26,40" fill="#00D9C0" fillOpacity="0.6" stroke="#00D9C0" />
              <line x1="88" y1="40" x2="140" y2="40" stroke="#FF8C42" strokeDasharray="3 4" className="flow-line" />
              <text x="148" y="44" fill="#F1F5F9" fontSize="9" fontFamily="JetBrains Mono">
                p24
              </text>
            </svg>
          </motion.div>
        </div>

        {/* Right column: 3D protein viewer */}
        <div className="md:col-span-7 h-[55vh] md:h-[calc(100vh-14rem)] relative">
          <ProteinViewer pdbId="3H47" />
          <div className="absolute -inset-8 -z-10 rounded-full blur-[100px] bg-[#FF8C42]/10 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
