import { PeptideResult } from '../data/results';
import { useLanguage } from '../hooks/useLanguage';

interface Props {
  results: PeptideResult[];
  kind: 'syfpeithi' | 'iedb';
  onSelect?: (r: PeptideResult) => void;
  selected?: string | null;
}

export default function ResultsTable({ results, kind, onSelect, selected }: Props) {
  const { t } = useLanguage();
  return (
    <div className="w-full h-full overflow-y-auto thin-scroll">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-[10px] uppercase tracking-widest text-muted border-b border-white/10">
            <th className="py-2 pr-4 font-medium">{t.slides.s05.chart.rank}</th>
            <th className="py-2 pr-4 font-medium">{t.slides.s05.chart.peptide}</th>
            <th className="py-2 pr-4 font-medium">
              {kind === 'syfpeithi' ? t.slides.s05.chart.score : t.slides.s06.chart.rank}
            </th>
            {kind === 'iedb' && (
              <>
                <th className="py-2 pr-4 font-medium">{t.slides.s06.chart.ic50}</th>
                <th className="py-2 pr-4 font-medium">{t.slides.s06.chart.method}</th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {results.map((r, i) => (
            <tr
              key={r.id}
              onClick={() => onSelect?.(r)}
              className={`cursor-pointer transition ${
                selected === r.id
                  ? 'bg-accentCyan/10'
                  : 'hover:bg-white/[0.03]'
              }`}
            >
              <td className="py-2 pr-4 font-mono text-muted">{String(i + 1).padStart(2, '0')}</td>
              <td className="py-2 pr-4 font-mono text-ink">{r.sequence}</td>
              <td className="py-2 pr-4 font-mono text-accentCyan">
                {kind === 'syfpeithi'
                  ? r.syfpeithiScore ?? '—'
                  : r.iedbPercentileRank !== null
                    ? r.iedbPercentileRank.toFixed(2)
                    : '—'}
              </td>
              {kind === 'iedb' && (
                <>
                  <td className="py-2 pr-4 font-mono text-muted">
                    {r.iedbIc50 !== null ? r.iedbIc50.toFixed(1) : '—'}
                  </td>
                  <td className="py-2 pr-4 text-muted text-xs">{r.predictionMethod ?? '—'}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
