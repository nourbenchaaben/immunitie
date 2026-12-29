import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PeptideResult } from '../data/results';

interface Props {
  results: PeptideResult[];
  kind: 'syfpeithi' | 'iedb';
  onSelect?: (r: PeptideResult) => void;
}

export default function ResultsChart({ results, kind, onSelect }: Props) {
  const data = results.map((r, i) => ({
    rank: i + 1,
    peptide: r.sequence,
    value:
      kind === 'syfpeithi' ? (r.syfpeithiScore ?? 0) : (r.iedbPercentileRank ?? 100),
    raw: r,
  }));

  const color = kind === 'syfpeithi' ? '#FF8C42' : '#00D9C0';
  const label = kind === 'syfpeithi' ? 'Score' : 'Percentile';

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 8, right: 32, left: 16, bottom: 8 }}
        >
          <XAxis
            type="number"
            stroke="#94A3B8"
            strokeOpacity={0.4}
            tick={{ fontSize: 10, fontFamily: 'JetBrains Mono' }}
          />
          <YAxis
            dataKey="peptide"
            type="category"
            stroke="#94A3B8"
            strokeOpacity={0.4}
            tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#F1F5F9' }}
            width={100}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,140,66,0.08)' }}
            contentStyle={{
              background: '#0A1220',
              border: '1px solid rgba(148,163,184,0.2)',
              borderRadius: 6,
              fontFamily: 'JetBrains Mono',
              fontSize: 11,
            }}
            formatter={(value: any, _name: any, item: any) => [
              `${label}: ${value}`,
              `Rank ${item.payload.rank}`,
            ]}
          />
          <Bar
            dataKey="value"
            radius={[0, 4, 4, 0]}
            onClick={(d: any) => onSelect?.(d.raw)}
            animationDuration={700}
          >
            {data.map((_, i) => (
              <Cell
                key={i}
                fill={color}
                fillOpacity={0.85 - i * 0.07}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
