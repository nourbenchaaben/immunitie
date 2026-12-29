import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';
import HLASelector from '../components/HLASelector';
import VennDiagram from '../components/VennDiagram';
import Heatmap from '../components/Heatmap';
import { getOverlapForAllele, hasData } from '../data/results';

export default function Slide07Comparison() {
  const { t } = useLanguage();
  const s = t.slides.s07;
  const [allele, setAllele] = useState('A0201');
  const [showIntersection, setShowIntersection] = useState(false);

  const { onlySyfpeithi, onlyIedb, shared } = getOverlapForAllele(allele);
  const empty = !hasData() || (onlySyfpeithi.length === 0 && onlyIedb.length === 0 && shared.length === 0);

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
            className="font-display text-3xl md:text-4xl xl:text-5xl text-ink mb-3"
          >
            {s.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-muted max-w-2xl mb-6"
          >
            {s.intro}
          </motion.p>
        </div>

        <div className="mb-6">
          <HLASelector selected={allele} onChange={(id) => { setAllele(id); setShowIntersection(false); }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
          {/* Venn */}
          <div className="lg:col-span-5 glass rounded-lg p-6 flex flex-col">
            {empty ? (
              <div className="flex-1 flex items-center justify-center text-muted text-sm">
                {s.selected.pending}
              </div>
            ) : (
              <VennDiagram
                onlyS={onlySyfpeithi.length}
                onlyI={onlyIedb.length}
                shared={shared.length}
                labels={s.venn}
                onIntersectionClick={() => setShowIntersection((v) => !v)}
                intersectionActive={showIntersection}
              />
            )}
          </div>

          {/* Right: selected intersection / heatmap */}
          <div className="lg:col-span-7 flex flex-col gap-4 min-h-0">
            {showIntersection ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-lg p-5 flex-1 min-h-0 flex flex-col"
              >
                <div className="label-tiny mb-3 text-accentCyan">
                  {s.selected.commonPeptides}
                </div>
                {shared.length === 0 ? (
                  <div className="text-sm text-muted">{s.selected.pending}</div>
                ) : (
                  <ul className="space-y-2 overflow-y-auto thin-scroll">
                    {shared.map((p) => (
                      <li key={p.id} className="flex items-center justify-between font-mono text-sm">
                        <span className="text-ink">{p.sequence}</span>
                        <span className="text-accentCyan">{p.syfpeithiScore}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ) : (
              <div className="glass rounded-lg p-5 flex-1 min-h-[200px] flex flex-col">
                <div className="label-tiny mb-3">{s.heatmap.title}</div>
                <div className="flex-1 min-h-0">
                  <Heatmap />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
