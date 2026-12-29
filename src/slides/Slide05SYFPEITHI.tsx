import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Table2 } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import HLASelector from '../components/HLASelector';
import ResultsChart from '../components/ResultsChart';
import ResultsTable from '../components/ResultsTable';
import { getTopPeptides, hasData, PeptideResult } from '../data/results';

export default function Slide05SYFPEITHI() {
  const { t } = useLanguage();
  const s = t.slides.s05;
  const [allele, setAllele] = useState('A0201');
  const [view, setView] = useState<'chart' | 'table'>('chart');
  const [selected, setSelected] = useState<string | null>(null);

  const top = getTopPeptides(allele, 'SYFPEITHI', 7);
  const empty = !hasData() || top.length === 0;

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

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <HLASelector selected={allele} onChange={setAllele} />
          <div className="flex items-center gap-1 rounded-full border border-white/10 p-1 bg-white/[0.02]">
            <button
              onClick={() => setView('chart')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition ${
                view === 'chart' ? 'bg-accentCyan/20 text-accentCyan' : 'text-muted hover:text-ink'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              {s.chart.viewChart}
            </button>
            <button
              onClick={() => setView('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition ${
                view === 'table' ? 'bg-accentCyan/20 text-accentCyan' : 'text-muted hover:text-ink'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              {s.chart.viewTable}
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 glass rounded-lg p-4 md:p-6">
          {empty ? (
            <EmptyState title={s.chart.pending} body={s.chart.pendingBody} />
          ) : view === 'chart' ? (
            <ResultsChart
              results={top}
              kind="syfpeithi"
              onSelect={(r) => setSelected(r.id)}
            />
          ) : (
            <ResultsTable
              results={top}
              kind="syfpeithi"
              onSelect={(r) => setSelected(r.id)}
              selected={selected}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="h-full flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-full border border-dashed border-accentCyan/40 flex items-center justify-center mb-5">
        <span className="w-2 h-2 rounded-full bg-accentCyan/60" />
      </div>
      <div className="font-display text-xl text-ink mb-2">{title}</div>
      <p className="text-sm text-muted max-w-md">{body}</p>
    </div>
  );
}
