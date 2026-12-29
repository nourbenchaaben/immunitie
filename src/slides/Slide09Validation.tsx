import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Users, Dna, CheckCircle2, ArrowDown, ExternalLink, ZoomIn, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../hooks/useLanguage';
import ProteinViewer from '../components/ProteinViewer';

const ICONS: Record<string, React.ComponentType<any>> = {
  binding: FlaskConical,
  tcell: Users,
  natural: Dna,
  confirmation: CheckCircle2,
};

const TCELL_DIAGRAM_URL =
  'https://images.openai.com/static-rsc-4/9uK9zvMKhjC74OW_0wIq--hTi6oF29Pj4167jWtbaj8PBAYAoMP1yaiJAHrNpPsXTrGUOC6WG2NlNxAH55-qXmQvQhby0yb7ZdGBmwMWuPge2T9IizqivScabo1eDyBNym1HKE4VBNOPIhqirQKOO7uIfyWREVYUhNAuQyC8oY3QIP3km-JwoBhP87i-BERQ?purpose=fullsize';
const NATURAL_PRESENTATION_DIAGRAM_URL =
  'https://images.openai.com/static-rsc-4/0s5eNHSfpxNlN6PM379Wll6SO1tVzXA5hKiMi1TGqgP3w7Q9o4Ys_o03Yaju-fqRVJHa9lI21o8FXkH5mmhGMwdsX1kYQEVO1fvJCesE9C3HTHagkkbsVhMp4ciVeUfM6j3XXYw-SgpvUNnY142nIc7dWF_62LIhYiLCL8kQjfElT2VzWRXzyA1-rLR4Jx-t?purpose=fullsize';
const CONFIRMATION_DIAGRAM_URL =
  'https://images.openai.com/static-rsc-4/9f6x6LSQ7Z4erV_2uVb2dXv855D1ggy_9SKooZ3l9STydB4aG8cMOdIi8O-h_gjvOwNXNHim-BIha6j1-Xn3_w00AxNp_1E53RsA4OG_9rt1ckWSOj-NiCwybps26bLsErYEQqir24qwuBaMj58kbULU7mXht57ZpLgp30U-1X5ZWgOjE2yl-rgRHKpLqM7E?purpose=fullsize';
export default function Slide09Validation() {
  const { t } = useLanguage();
  const s = t.slides.s09;
  const [active, setActive] = useState<string>('binding');
  const activeStage = s.stages.find((stage) => stage.key === active);
  const detail = s.stageDetails[active as keyof typeof s.stageDetails];
  const visual = active === 'tcell'
      ? { src: TCELL_DIAGRAM_URL, alt: s.visualAlts.tcell }
      : active === 'natural'
        ? { src: NATURAL_PRESENTATION_DIAGRAM_URL, alt: s.visualAlts.natural }
        : { src: CONFIRMATION_DIAGRAM_URL, alt: s.visualAlts.confirmation };

  return (
    <div className="relative w-full h-full px-6 md:px-12 lg:px-20 pt-20 pb-24">
      <div className="dot-grid absolute inset-0 opacity-[0.06] pointer-events-none" />
      <div className="relative max-w-5xl mx-auto h-full flex flex-col">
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
            className="font-display text-3xl md:text-4xl xl:text-5xl text-ink mb-8"
          >
            {s.title}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 min-h-0">
          {/* Timeline */}
          <div className="md:col-span-5 flex flex-col gap-1">
            {s.stages.map((stage, i) => {
              const Icon = ICONS[stage.key];
              const isActive = active === stage.key;
              return (
                <div key={stage.key} className="relative">
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    onClick={() => setActive(stage.key)}
                    aria-pressed={isActive}
                    className={`group w-full text-left flex items-center gap-4 p-4 rounded-lg border transition-all ${
                      isActive
                        ? 'border-accentCyan/60 bg-[#07141b]/90 shadow-[0_0_24px_rgba(0,217,192,0.08)]'
                        : 'border-white/10 bg-[#080c13]/80 hover:border-accentCyan/30 hover:bg-[#0a1119]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border transition ${
                        isActive
                          ? 'border-accentCyan bg-accentCyan/20'
                          : 'border-white/10 bg-white/[0.04]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${isActive ? 'text-accentCyan' : 'text-muted'}`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-display text-base text-ink">{stage.title}</div>
                      <div className="label-tiny mt-0.5">{stage.caption}</div>
                    </div>
                    <span className={`font-mono text-[10px] tracking-widest ${isActive ? 'text-accentCyan' : 'text-muted/60'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </motion.button>
                  {i < s.stages.length - 1 && (
                    <div className="flex justify-center my-1">
                      <ArrowDown className="w-3.5 h-3.5 text-accentCyan/40" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="md:col-span-7 relative h-full">
            <AnimatePresence mode="sync">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 rounded-lg border border-white/10 bg-[#080c13]/90 shadow-[0_12px_48px_rgba(0,0,0,0.28)] p-5 md:p-6 h-full flex flex-col min-h-0"
              >
                <div className="label-tiny mb-2 text-accentCyan">{activeStage?.caption}</div>
                <h3 className="font-display text-2xl md:text-3xl text-ink mb-3">{activeStage?.title}</h3>
                {detail && (
                  <p className="text-sm md:text-base text-ink/85 leading-relaxed mb-4">{detail}</p>
                )}
                <div className="relative flex-1 min-h-[220px]">
                  {active === 'binding' ? (
                    <ProteinViewer
                      pdbId="7ZUC"
                      sourceLabel="Source: RCSB PDB 7ZUC"
                      sourceUrl="https://www.rcsb.org/3d-view/7ZUC/1"
                    />
                  ) : (
                    <ReferenceImage
                      src={visual.src}
                      fallbackHref={visual.src}
                      alt={visual.alt}
                      label={activeStage?.title ?? ''}
                      zoomLabel={s.zoomImage}
                      closeLabel={s.closeImage}
                      openOriginalLabel={s.openOriginal}
                      unavailableLabel={s.unavailableImage}
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReferenceImage({
  src,
  fallbackHref,
  alt,
  label,
  zoomLabel,
  closeLabel,
  openOriginalLabel,
  unavailableLabel,
}: {
  src: string;
  fallbackHref: string;
  alt: string;
  label: string;
  zoomLabel: string;
  closeLabel: string;
  openOriginalLabel: string;
  unavailableLabel: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (hasError) {
    return (
      <a
        href={fallbackHref}
        target="_blank"
        rel="noreferrer noopener"
        className="h-full min-h-[220px] rounded-lg border border-white/10 bg-navy-900/60 flex flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted hover:text-ink transition"
      >
        <ExternalLink className="w-5 h-5 text-accentCyan" />
        <span>{unavailableLabel}</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group relative block h-full min-h-[220px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070a10] p-3 text-left shadow-inner shadow-black/40 transition hover:border-accentCyan/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accentCyan"
        aria-label={`${label} — ${zoomLabel}`}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full rounded-lg object-contain"
          onError={() => setHasError(true)}
        />
        <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-md border border-white/10 bg-navy-950/90 px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-ink/80 opacity-80 transition group-hover:opacity-100">
          <ZoomIn className="h-3.5 w-3.5 text-accentCyan" />
          {zoomLabel}
        </span>
      </button>
      {isOpen && createPortal(
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#020408]/95 p-4 backdrop-blur-md md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          onClick={() => setIsOpen(false)}
        >
          <div className="absolute inset-0 dot-grid opacity-[0.08] pointer-events-none" />
          <div className="relative flex h-full w-full max-w-7xl flex-col rounded-xl border border-accentCyan/25 bg-[#070a10] p-3 shadow-[0_0_60px_rgba(0,217,192,0.08)] md:p-5" onClick={(event) => event.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="label-tiny text-accentCyan">{label}</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition hover:border-accentCyan/50 hover:text-ink"
                aria-label={closeLabel}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black/30">
              <img src={src} alt={alt} className="h-full w-full object-contain" onError={() => setHasError(true)} />
            </div>
            <a href={fallbackHref} target="_blank" rel="noreferrer noopener" className="mt-3 self-end text-xs text-muted transition hover:text-accentCyan">
              {openOriginalLabel} <ExternalLink className="ml-1 inline h-3 w-3" />
            </a>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
