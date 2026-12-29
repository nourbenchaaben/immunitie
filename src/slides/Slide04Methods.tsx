import { motion } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function Slide04Methods() {
  const { t } = useLanguage();
  const s = t.slides.s04;
  const [open, setOpen] = useState<'syf' | 'iedb' | null>(null);

  return (
    <div className="relative w-full h-full px-6 md:px-12 lg:px-20 pt-20 pb-24 overflow-hidden">
      <div className="dot-grid absolute inset-0 opacity-[0.06] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto h-full flex flex-col">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="label-tiny mb-4 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-accentCyan" />
            {s.label}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl xl:text-5xl text-ink mb-2"
          >
            {s.title}
          </motion.h2>
        </div>

        {/* Two panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 my-6 md:my-8 flex-1">
          <MethodPanel
            side="left"
            name={s.syfpeithi.name}
            short={s.syfpeithi.short}
            points={s.syfpeithi.points}
            linkLabel={s.syfpeithi.link}
            href="https://www.syfpeithi.de/"
            open={open === 'syf'}
            onToggle={() => setOpen(open === 'syf' ? null : 'syf')}
            color="cyan"
          />

          {/* Central peptide-HLA diagram */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
            <PeptideHlaCentral />
          </div>

          <MethodPanel
            side="right"
            name={s.iedb.name}
            short={s.iedb.short}
            points={s.iedb.points}
            linkLabel={s.iedb.link}
            href="https://www.iedb.org/"
            open={open === 'iedb'}
            onToggle={() => setOpen(open === 'iedb' ? null : 'iedb')}
            color="violet"
          />
        </div>

        {/* Bottom workflow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-lg px-5 md:px-8 py-4 md:py-5 flex flex-col md:flex-row items-center gap-3 md:gap-6 justify-center text-sm md:text-base"
        >
          <div className="text-muted text-center md:text-left">{s.workflow}</div>
          <div className="text-accentCyan font-mono text-xl">→</div>
          <div className="font-display text-ink">{s.workflowResult}</div>
        </motion.div>

        <div className="mt-4 text-[11px] text-muted/80 text-center italic">
          {s.note}
        </div>
      </div>
    </div>
  );
}

function MethodPanel({
  name,
  short,
  points,
  linkLabel,
  href,
  open,
  onToggle,
  color,
}: {
  side: 'left' | 'right';
  name: string;
  short: string;
  points: string[];
  linkLabel: string;
  href: string;
  open: boolean;
  onToggle: () => void;
  color: 'cyan' | 'violet';
}) {
  const accent = color === 'cyan' ? 'accentCyan' : 'accentViolet';
  const accentHex = color === 'cyan' ? '#FF8C42' : '#00D9C0';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      onClick={onToggle}
      className={`relative glass rounded-lg p-6 md:p-8 cursor-pointer transition-all duration-300 ${
        open ? 'ring-1 ring-' + accent : ''
      }`}
      style={{ borderColor: open ? `${accentHex}33` : undefined }}
    >
      <div
        className="absolute top-0 left-6 w-16 h-[2px]"
        style={{ background: accentHex }}
      />
      <div className="label-tiny mb-2" style={{ color: accentHex }}>
        {short}
      </div>
      <h3
        className="font-display text-2xl md:text-3xl mb-4"
        style={{ color: accentHex }}
      >
        {name}
      </h3>
      <ul className="space-y-2.5 mb-6">
        {points.map((p, i) => (
          <li key={i} className="text-sm text-ink/85 flex items-start gap-3">
            <span
              className="mt-2 w-1 h-1 rounded-full shrink-0"
              style={{ background: accentHex }}
            />
            {p}
          </li>
        ))}
      </ul>
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        onClick={(e) => e.stopPropagation()}
        className="text-xs inline-flex items-center gap-1.5 hover:underline transition"
        style={{ color: accentHex }}
      >
        {linkLabel} <ExternalLink className="w-3 h-3" />
      </a>
    </motion.div>
  );
}

function PeptideHlaCentral() {
  return (
    <svg width="180" height="180" viewBox="0 0 180 180" className="opacity-90">
      <defs>
        <radialGradient id="hlaGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#FF8C42" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF8C42" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="90" cy="90" r="70" fill="url(#hlaGlow)" />
      {/* HLA "groove" */}
      <path
        d="M 40 90 Q 90 130 140 90"
        fill="none"
        stroke="#FF8C42"
        strokeWidth="2"
        strokeOpacity="0.7"
      />
      <path
        d="M 40 110 Q 90 150 140 110"
        fill="none"
        stroke="#00D9C0"
        strokeWidth="2"
        strokeOpacity="0.7"
      />
      {/* Peptide beads */}
      {Array.from({ length: 9 }).map((_, i) => {
        const t = i / 8;
        const x = 40 + t * 100;
        const y = 90 + Math.sin(t * Math.PI) * 20;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="5"
            fill={i % 2 === 0 ? '#FF8C42' : '#00D9C0'}
            fillOpacity="0.9"
          />
        );
      })}
    </svg>
  );
}
