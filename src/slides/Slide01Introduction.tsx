import { motion } from 'framer-motion';
import HIV3D from '../components/HIV3D';
import { useLanguage } from '../hooks/useLanguage';

export default function Slide01Introduction() {
  const { t } = useLanguage();
  const s = t.slides.s01;

  return (
    <div className="relative w-full h-full flex items-center">
      <div className="dot-grid absolute inset-0 opacity-[0.08] pointer-events-none" />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pt-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[calc(100vh-10rem)]">
          {/* Left: text */}
          <div className="lg:col-span-6 xl:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="label-tiny mb-6 flex items-center gap-3"
            >
              <span className="w-8 h-px bg-accentCyan" />
              {s.label}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display text-5xl md:text-6xl xl:text-6xl text-ink leading-[0.98] tracking-tight mb-8"
            >
              In Silico{' '}
              <span className="bg-gradient-to-br from-[#FF8C42] via-[#FF2E63] to-[#00D9C0] bg-clip-text text-transparent text-glow-amber">
                Prediction
              </span>
              <br />
              of HLA Class I Epitopes
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg md:text-xl text-muted mb-8 font-light"
            >
              {s.subtitle}
            </motion.p>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="space-y-2.5 mb-10"
            >
              {s.bullets.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className="text-sm md:text-base text-ink/85 flex items-start gap-3"
                >
                  <span className="mt-2 w-1 h-1 rounded-full bg-accentCyan shrink-0" />
                  {b}
                </motion.li>
              ))}
            </motion.ul>

            {/* Editable placeholders */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="grid grid-cols-2 gap-x-6 gap-y-3 pt-6 border-t border-white/10 max-w-md"
            >
              <EditableField value={s.placeholders.names} />
              <EditableField value={s.placeholders.year} />
              <EditableField value={s.placeholders.university} />
              <EditableField value={s.placeholders.program} />
            </motion.div>
          </div>

          {/* Right: 3D virus */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-7 h-[55vh] lg:h-[78vh] relative"
          >
            <HIV3D />
            <div className="hidden md:block">
              <Annotation label="Envelope" text={s.annotations.envelope} color="#FF8C42" position="top-[18%] left-[8%]" />
              <Annotation label="Capsid" text={s.annotations.capsid} color="#00D9C0" position="top-[58%] right-[10%] text-right" />
              <Annotation label="Genome" text={s.annotations.genome} color="#FF2E63" position="bottom-[16%] left-[12%]" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function EditableField({ value }: { value: string }) {
  return (
    <div
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      className="text-sm text-ink/80 font-mono border-b border-dashed border-white/15 pb-1 outline-none focus:border-accentCyan/50 transition"
    >
      {value}
    </div>
  );
}

function Annotation({ label, text, color, position }: { label: string; text: string; color: string; position: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6 }}
      className={`absolute ${position} max-w-[200px]`}
    >
      <div className="text-[10px] uppercase tracking-[0.3em] font-mono mb-1" style={{ color }}>· {label}</div>
      <div className="text-[11px] text-muted leading-snug">{text}</div>
    </motion.div>
  );
}
