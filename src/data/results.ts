import type { Allele } from './alleles';

export type PredictionSource = 'SYFPEITHI' | 'IEDB';

export interface PeptideResult {
  id: string;
  sequence: string;
  start: number;
  end: number;
  alleleId: string;
  syfpeithiScore: number | null;
  iedbPercentileRank: number | null; // 0..100; lower = stronger
  iedbIc50: number | null; // nM, when available
  predictionMethod: string | null; // e.g. "NetMHCpan 4.1 EL"
  source: PredictionSource;
}

export const results: PeptideResult[] = [
  // SYFPEITHI: HLA-A*02:01
  { id: 'S-A0201-1', sequence: 'DLNTMLNTV', start: 51, end: 59, alleleId: 'A0201', syfpeithiScore: 75.0, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0201-2', sequence: 'WIILGLNKI', start: 133, end: 141, alleleId: 'A0201', syfpeithiScore: 75.0, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0201-3', sequence: 'DIAGTTSTL', start: 103, end: 111, alleleId: 'A0201', syfpeithiScore: 69.4, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0201-4', sequence: 'TLNAWVKVV', start: 19, end: 27, alleleId: 'A0201', syfpeithiScore: 66.7, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0201-5', sequence: 'IILGLNKIV', start: 134, end: 142, alleleId: 'A0201', syfpeithiScore: 66.7, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0201-6', sequence: 'KALGPAATL', start: 203, end: 211, alleleId: 'A0201', syfpeithiScore: 66.7, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0201-7', sequence: 'RMYSPTSIL', start: 143, end: 151, alleleId: 'A0201', syfpeithiScore: 61.1, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },

  // SYFPEITHI: HLA-A*03:01
  { id: 'S-A0301-1', sequence: 'PIPVGEIYK', start: 123, end: 131, alleleId: 'A0301', syfpeithiScore: 67.7, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0301-2', sequence: 'ILDIRQGPK', start: 150, end: 158, alleleId: 'A0301', syfpeithiScore: 64.5, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0301-3', sequence: 'MVHQAISPR', start: 10, end: 18, alleleId: 'A0301', syfpeithiScore: 54.8, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0301-4', sequence: 'ILGLNKIVR', start: 135, end: 143, alleleId: 'A0301', syfpeithiScore: 54.8, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0301-5', sequence: 'GLNKIVRMY', start: 137, end: 145, alleleId: 'A0301', syfpeithiScore: 54.8, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0301-6', sequence: 'KTILKALGP', start: 199, end: 207, alleleId: 'A0301', syfpeithiScore: 54.8, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-A0301-7', sequence: 'RWIILGLNK', start: 132, end: 140, alleleId: 'A0301', syfpeithiScore: 51.6, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },

  // SYFPEITHI: HLA-B*07:02
  { id: 'S-B0702-1', sequence: 'GPGHKARVL', start: 223, end: 231, alleleId: 'B0702', syfpeithiScore: 66.7, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-B0702-2', sequence: 'TPQDLNTML', start: 48, end: 56, alleleId: 'B0702', syfpeithiScore: 63.6, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-B0702-3', sequence: 'NPPIPVGEI', start: 121, end: 129, alleleId: 'B0702', syfpeithiScore: 60.6, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-B0702-4', sequence: 'SPRTLNAWV', start: 16, end: 24, alleleId: 'B0702', syfpeithiScore: 57.6, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-B0702-5', sequence: 'HPVHAGPIA', start: 84, end: 92, alleleId: 'B0702', syfpeithiScore: 54.5, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-B0702-6', sequence: 'GPAATLEEM', start: 206, end: 214, alleleId: 'B0702', syfpeithiScore: 54.5, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },
  { id: 'S-B0702-7', sequence: 'KALGPAATL', start: 203, end: 211, alleleId: 'B0702', syfpeithiScore: 51.5, iedbPercentileRank: null, iedbIc50: null, predictionMethod: null, source: 'SYFPEITHI' },

  // IEDB (NetMHCpan EL 4.1): HLA-A*02:01
  { id: 'I-A0201-1', sequence: 'RMYSPTSIL', start: 143, end: 151, alleleId: 'A0201', syfpeithiScore: null, iedbPercentileRank: 0.36, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0201-2', sequence: 'ATLEEMMTA', start: 209, end: 217, alleleId: 'A0201', syfpeithiScore: null, iedbPercentileRank: 0.49, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0201-3', sequence: 'TLNAWVKVV', start: 19, end: 27, alleleId: 'A0201', syfpeithiScore: null, iedbPercentileRank: 0.63, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0201-4', sequence: 'YVDRFYKTL', start: 164, end: 172, alleleId: 'A0201', syfpeithiScore: null, iedbPercentileRank: 0.75, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0201-5', sequence: 'MTNNPPIPV', start: 118, end: 126, alleleId: 'A0201', syfpeithiScore: null, iedbPercentileRank: 0.97, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0201-6', sequence: 'AEWDRVHPV', start: 78, end: 86, alleleId: 'A0201', syfpeithiScore: null, iedbPercentileRank: 1.1, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0201-7', sequence: 'AISPRTLNA', start: 14, end: 22, alleleId: 'A0201', syfpeithiScore: null, iedbPercentileRank: 1.4, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },

  // IEDB (NetMHCpan EL 4.1): HLA-A*03:01
  { id: 'I-A0301-1', sequence: 'HQAAMQMLK', start: 62, end: 70, alleleId: 'A0301', syfpeithiScore: null, iedbPercentileRank: 0.25, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0301-2', sequence: 'GLNKIVRMY', start: 137, end: 145, alleleId: 'A0301', syfpeithiScore: null, iedbPercentileRank: 0.43, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0301-3', sequence: 'MVHQAISPR', start: 10, end: 18, alleleId: 'A0301', syfpeithiScore: null, iedbPercentileRank: 0.74, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0301-4', sequence: 'ILDIRQGPK', start: 150, end: 158, alleleId: 'A0301', syfpeithiScore: null, iedbPercentileRank: 0.79, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0301-5', sequence: 'RMYSPTSIL', start: 143, end: 151, alleleId: 'A0301', syfpeithiScore: null, iedbPercentileRank: 1.1, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0301-6', sequence: 'RQGPKEPFR', start: 154, end: 162, alleleId: 'A0301', syfpeithiScore: null, iedbPercentileRank: 1.2, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-A0301-7', sequence: 'RWIILGLNK', start: 132, end: 140, alleleId: 'A0301', syfpeithiScore: null, iedbPercentileRank: 2.2, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },

  // IEDB (NetMHCpan EL 4.1): HLA-B*07:02
  { id: 'I-B0702-1', sequence: 'GPGHKARVL', start: 223, end: 231, alleleId: 'B0702', syfpeithiScore: null, iedbPercentileRank: 0.07, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-B0702-2', sequence: 'TPQDLNTML', start: 48, end: 56, alleleId: 'B0702', syfpeithiScore: null, iedbPercentileRank: 0.11, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-B0702-3', sequence: 'SPRTLNAWV', start: 16, end: 24, alleleId: 'B0702', syfpeithiScore: null, iedbPercentileRank: 0.12, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-B0702-4', sequence: 'GPAATLEEM', start: 206, end: 214, alleleId: 'B0702', syfpeithiScore: null, iedbPercentileRank: 0.17, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-B0702-5', sequence: 'KALGPAATL', start: 203, end: 211, alleleId: 'B0702', syfpeithiScore: null, iedbPercentileRank: 0.33, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-B0702-6', sequence: 'HPVHAGPIA', start: 84, end: 92, alleleId: 'B0702', syfpeithiScore: null, iedbPercentileRank: 0.47, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
  { id: 'I-B0702-7', sequence: 'RMYSPTSIL', start: 143, end: 151, alleleId: 'B0702', syfpeithiScore: null, iedbPercentileRank: 0.58, iedbIc50: null, predictionMethod: 'NetMHCpan EL 4.1', source: 'IEDB' },
];

export function hasData(): boolean {
  return results.length > 0;
}

export function getTopPeptides(
  alleleId: string,
  source: PredictionSource,
  count = 7,
): PeptideResult[] {
  const filtered = results.filter((r) => r.alleleId === alleleId && r.source === source);
  const withMetric = filtered.filter((r) =>
    source === 'SYFPEITHI' ? r.syfpeithiScore !== null : r.iedbPercentileRank !== null,
  );
  const sorted = [...withMetric].sort((a, b) => {
    if (source === 'SYFPEITHI') {
      return (b.syfpeithiScore ?? 0) - (a.syfpeithiScore ?? 0);
    }
    return (a.iedbPercentileRank ?? 100) - (b.iedbPercentileRank ?? 100);
  });
  return sorted.slice(0, count);
}

export function getOverlapForAllele(alleleId: string): {
  onlySyfpeithi: PeptideResult[];
  onlyIedb: PeptideResult[];
  shared: PeptideResult[];
} {
  const topS = getTopPeptides(alleleId, 'SYFPEITHI', 7);
  const topI = getTopPeptides(alleleId, 'IEDB', 7);
  const sSeq = new Set(topS.map((p) => p.sequence));
  const iSeq = new Set(topI.map((p) => p.sequence));

  const onlySyfpeithi = topS.filter((p) => !iSeq.has(p.sequence));
  const onlyIedb = topI.filter((p) => !sSeq.has(p.sequence));
  const sharedSeqs = new Set([...sSeq].filter((s) => iSeq.has(s)));
  const shared = topS.filter((p) => sharedSeqs.has(p.sequence));

  return { onlySyfpeithi, onlyIedb, shared };
}

export function getPeptidesAcrossAlleles(): Array<{ sequence: string; alleleIds: string[] }> {
  const map = new Map<string, Set<string>>();
  for (const r of results) {
    if (!map.has(r.sequence)) map.set(r.sequence, new Set());
    map.get(r.sequence)!.add(r.alleleId);
  }
  return Array.from(map.entries())
    .map(([sequence, al]) => ({ sequence, alleleIds: Array.from(al) }))
    .sort((a, b) => b.alleleIds.length - a.alleleIds.length);
}

export function getCandidatePeptides(): Array<{
  sequence: string;
  alleles: string[];
  syfpeithiScore: number | null;
  iedbPercentileRank: number | null;
}> {
  const grouped = new Map<
    string,
    { alleles: Set<string>; syfScore: number | null; iedb: number | null }
  >();

  for (const r of results) {
    if (!grouped.has(r.sequence)) {
      grouped.set(r.sequence, {
        alleles: new Set(),
        syfScore: null,
        iedb: null,
      });
    }
    const g = grouped.get(r.sequence)!;
    g.alleles.add(r.alleleId);
    if (r.syfpeithiScore !== null) {
      g.syfScore = Math.max(g.syfScore ?? 0, r.syfpeithiScore);
    }
    if (r.iedbPercentileRank !== null) {
      g.iedb = g.iedb === null ? r.iedbPercentileRank : Math.min(g.iedb, r.iedbPercentileRank);
    }
  }

  return Array.from(grouped.entries())
    .map(([sequence, g]) => ({
      sequence,
      alleles: Array.from(g.alleles),
      syfpeithiScore: g.syfScore,
      iedbPercentileRank: g.iedb,
    }))
    .filter((c) => c.syfpeithiScore !== null && c.iedbPercentileRank !== null)
    .sort((a, b) => {
      const sa = (a.syfpeithiScore ?? 0) - (a.iedbPercentileRank ?? 100) * 0.5;
      const sb = (b.syfpeithiScore ?? 0) - (b.iedbPercentileRank ?? 100) * 0.5;
      return sb - sa;
    });
}

export function getAllAlleleResults(allele: Allele): PeptideResult[] {
  return results.filter((r) => r.alleleId === allele.id);
}
