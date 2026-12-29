export interface Allele {
  id: string;
  name: string;
  syfpeithiName: string;
  iedbName: string;
}

export const ALLELES: Allele[] = [
  { id: 'A0201', name: 'HLA-A*02:01', syfpeithiName: 'HLA-A*02:01', iedbName: 'HLA-A*02:01' },
  { id: 'A0301', name: 'HLA-A*03:01', syfpeithiName: 'HLA-A*03:01', iedbName: 'HLA-A*03:01' },
  { id: 'B0702', name: 'HLA-B*07:02', syfpeithiName: 'HLA-B*07:02', iedbName: 'HLA-B*07:02' },
];
