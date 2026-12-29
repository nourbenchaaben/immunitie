export interface Reference {
  title: string;
  description: string;
  url: string;
  source: string;
}

export const REFERENCES: Reference[] = [
  {
    title: 'UniProt P04591',
    description: 'HIV-1 HXB2 Gag-Pol polyprotein entry, source of the p24 sequence.',
    url: 'https://www.uniprot.org/uniprotkb/P04591',
    source: 'UniProt',
  },
  {
    title: 'SYFPEITHI — Rammensee et al.',
    description: 'Motif-based prediction of MHC ligands and peptide motifs.',
    url: 'https://www.syfpeithi.de/',
    source: 'SYFPEITHI',
  },
  {
    title: 'IEDB — Immune Epitope Database',
    description: 'MHC class I binding prediction tools and curated epitope data.',
    url: 'https://www.iedb.org/',
    source: 'IEDB / NIAID',
  },
  {
    title: 'RCSB PDB 3H47',
    description: 'X-ray structure of the mature HIV-1 capsid hexamer (Pornillos et al., 2009).',
    url: 'https://www.rcsb.org/structure/3H47',
    source: 'RCSB Protein Data Bank',
  },
  {
    title: 'Pornillos O. et al. (2009)',
    description: 'X-ray structures of the hexameric building block of the HIV capsid.',
    url: 'https://doi.org/10.1016/j.cell.2009.04.063',
    source: 'Cell',
  },
  {
    title: 'Nielsen M. et al. — NetMHCpan',
    description: 'State-of-the-art MHC class I binding prediction used by IEDB.',
    url: 'https://doi.org/10.1007/s00251-017-0987-5',
    source: 'Immunogenetics',
  },
];
