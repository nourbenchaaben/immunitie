import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Copy, Check, ExternalLink, ChevronDown } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { ALLELES } from '../data/alleles';

const P24_SEQUENCE =
  'PIVQNIQGQMVHQAISPRTLNAWVKVVEEKAFSPEVIPMFSALSEGATPQDLNTMLNTVG' +
  'GHQAAMQMLKETINEEAAEWDRVHPVHAGPIAPGQMREPRGSDIAGTTSTLQEQIGWMTN' +
  'NPPIPVGEIYKRWIILGLNKIVRMYSPTSILDIRQGPKEPFRDYVDRFYKTLRAEQASQE' +
  'VKNWMTETLLVQNANPDCKTILKALGPAATLEEMMTACQGVGGPGHKARVL';

export default function Slide03Sequence() {
  const { t } = useLanguage();
  const s = t.slides.s03;
  const [activeStep, setActiveStep] = useState<string>('uniprot');
  const [fastaOpen, setFastaOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const stepDetails: Record<string, string> = {
    uniprot:
      'UniProt P04591 — HIV-1 HXB2 polyprotein entry. Verified sequence source for the study.',
    gag: 'Gag polyprotein — 500 amino acids. N-terminal region of the polyprotein.',
    p24: 'p24 — capsid (CA) region, positions 133–363 of Gag. 231 aa.',
    fasta: 'FASTA — extract of p24 ready for SYFPEITHI and IEDB submission.',
  };

  const fastaSequence = `>sp|P04591|GAG_HV1H2 Capsid protein p24 (133-363)\n${P24_SEQUENCE.replace(/(.{60})/g, '$1\n').trim()}`;

  const copyFasta = async () => {
    try {
      await navigator.clipboard.writeText(fastaSequence);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className="relative w-full h-full overflow-y-auto slide-scroll px-6 md:px-12 lg:px-20 pt-20 pb-24"
      aria-label={s.title}
    >
      <div className="dot-grid absolute inset-0 opacity-[0.06] pointer-events-none" />
      <div className="relative max-w-6xl mx-auto min-h-full flex flex-col">
        {/* Header */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="label-tiny mb-4 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-accentCyan" />
            {s.label}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl xl:text-5xl text-ink mb-8"
          >
            From Protein to Sequence
          </motion.h2>
        </div>

        {/* Workflow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6"
        >
          {s.steps.map((step, i) => (
            <div key={step.key} className="relative">
              <button
                onClick={() => setActiveStep(step.key)}
                className={`w-full text-left rounded-lg p-4 border transition-all duration-300 ${
                  activeStep === step.key
                    ? 'border-accentCyan/60 bg-accentCyan/[0.06]'
                    : 'border-white/10 bg-white/[0.02] hover:border-accentCyan/30'
                }`}
              >
                <div className="label-tiny mb-1">{String(i + 1).padStart(2, '0')}</div>
                <div className="font-display text-base md:text-lg text-ink">
                  {step.title}
                </div>
                <div className="font-mono text-[11px] text-muted mt-1">
                  {step.caption}
                </div>
              </button>
              {i < s.steps.length - 1 && (
                <div className="hidden md:block absolute right-[-10px] top-1/2 -translate-y-1/2 w-4 h-px bg-accentCyan/40" />
              )}
            </div>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-muted mb-6 pl-1 border-l-2 border-accentCyan/40 pl-4"
          >
            {stepDetails[activeStep]}
          </motion.div>
        </AnimatePresence>

        {/* 3-big numbers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8"
        >
          <BigStat value="231" unit="aa" />
          <BigStat value="9" unit="aa" />
          <BigStat value="3" unit="HLA alleles" />
        </motion.div>

        {/* Bottom row: parameters + fasta */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-0">
          {/* Parameters */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="glass rounded-lg p-5"
          >
            <div className="label-tiny mb-4">{s.params.title}</div>
            <dl className="space-y-3 text-sm">
              <Row label={s.refs.accession} value={
                <a
                  href="https://www.uniprot.org/uniprotkb/P04591"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-mono text-accentCyan hover:underline inline-flex items-center gap-1"
                >
                  P04591 <ExternalLink className="w-3 h-3" />
                </a>
              } />
              <Row label={s.refs.organism} value={s.refs.organismValue} />
              <Row label={s.refs.gag} value={s.refs.gagValue} />
              <Row label={s.refs.capsid} value={s.refs.capsidValue} />
              <Row label={s.refs.length} value={s.refs.lengthValue} />
              <Row label={s.params.peptide} value={s.params.peptideValue} />
              <Row
                label={s.params.alleles}
                value={
                  <div className="flex flex-wrap gap-1.5">
                    {ALLELES.map((a) => (
                      <span
                        key={a.id}
                        className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10"
                      >
                        {a.name}
                      </span>
                    ))}
                  </div>
                }
              />
            </dl>
          </motion.div>

          {/* FASTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="glass rounded-lg p-5 flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="label-tiny">{s.fasta.title}</div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setFastaOpen((v) => !v)}
                  className="text-xs text-muted hover:text-ink flex items-center gap-1"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${fastaOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
            </div>
            <div className="flex-1 min-h-0">
              <AnimatePresence>
                {fastaOpen ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <pre className="font-mono text-[10px] md:text-[11px] text-ink/80 whitespace-pre-wrap break-all">
                      {fastaSequence}
                    </pre>
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        onClick={copyFasta}
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/10 hover:border-accentCyan/40 text-muted hover:text-ink transition"
                      >
                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copied ? s.fasta.copied : s.fasta.copy}
                      </button>
                      <a
                        href="https://www.uniprot.org/uniprotkb/P04591"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/10 hover:border-accentCyan/40 text-muted hover:text-ink transition"
                      >
                        {s.fasta.open} <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-xs text-muted italic">
                    {s.fasta.pending}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-muted text-xs">{label}</dt>
      <dd className="text-ink text-right text-sm">{value}</dd>
    </div>
  );
}

function BigStat({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="text-center">
      <div className="font-mono text-5xl md:text-6xl text-ink tabular-nums">{value}</div>
      <div className="label-tiny mt-1">{unit}</div>
    </div>
  );
}
