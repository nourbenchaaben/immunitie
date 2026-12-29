import { ALLELES } from '../data/alleles';
import { getPeptidesAcrossAlleles } from '../data/results';

export default function Heatmap() {
  const rows = getPeptidesAcrossAlleles();

  if (rows.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center text-muted text-sm font-mono">
        — — —
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto thin-scroll">
      <table className="w-full text-xs font-mono">
        <thead>
          <tr>
            <th />
            {ALLELES.map((a) => (
              <th key={a.id} className="px-2 py-1 text-muted text-[10px] font-normal">
                {a.name.replace(/^HLA-/, '')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.sequence}>
              <td className="px-2 py-1 text-ink whitespace-nowrap">{row.sequence}</td>
              {ALLELES.map((a) => {
                const active = row.alleleIds.includes(a.id);
                return (
                  <td key={a.id} className="p-0.5">
                    <div
                      className={`h-6 rounded-sm transition-all ${
                        active
                          ? 'bg-accentCyan/70 shadow-[0_0_12px_rgba(50,213,232,0.35)]'
                          : 'bg-white/[0.04]'
                      }`}
                      title={`${row.sequence} · ${a.name}${active ? ' ✓' : ''}`}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
