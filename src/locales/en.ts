export const en = {
  meta: {
    title: 'Molecular Discovery',
    projectLabel: 'HIV-1 | HLA Class I',
    brand: 'Molecular Discovery',
  },
  controls: {
    previous: 'Previous',
    next: 'Next',
    overview: 'Overview',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit fullscreen',
    notes: 'Speaker notes',
    references: 'References',
    close: 'Close',
    timer: 'Timer',
    startTimer: 'Start',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    restart: 'Restart presentation',
    language: 'Language',
  },
  overview: {
    title: 'Slide overview',
  },
  notes: {
    title: 'Speaker notes',
    duration: 'Suggested duration',
    seconds: 'sec',
  },
  references: {
    title: 'Scientific references',
  },
  slides: {
    s01: {
      label: '01 / Pathogen',
      title: 'In Silico Prediction of HLA Class I Epitopes',
      subtitle: 'Exploring HIV-1 Gag p24',
      bullets: [
        'HIV-1 is a human immunodeficiency virus.',
        'It primarily targets CD4+ T cells.',
        'Cellular immunity plays an important role in the immune response.',
      ],
      annotations: {
        envelope: 'Envelope — glycoprotein shell',
        capsid: 'Capsid — p24 core',
        genome: 'Genetic material — RNA',
      },
      placeholders: {
        names: 'Nour Benchaaben and Dorra Rekik',
        university: 'ISBST',
        program: 'Immunology and Genetics of Infections',
        year: '2026–2027',
      },
      notes:
        'Good morning everyone. Today, Me and dorra will be  presenting In Silico Prediction of HLA Class I Epitopes on the HIV-1 Gag p24 protein.\n\nSince HIV-1 targets CD4+ T cells, it progressively weakens the human immune system, making cell-mediated immunity essential to the immune response. On the right, you can see the virus structure—its outer envelope, RNA genome, and the p24 capsid core, which is our focus today.',
    },
    s02: {
      label: '02 / Target protein',
      title: 'Gag p24 — The Viral Capsid',
      bullets: [
        'Major structural component of the viral capsid.',
        'Essential role in viral structure.',
        'Contains conserved regions.',
        'Relevant to CD8+ T-cell immune responses.',
      ],
      why: 'Why p24?',
      whyBody:
        'p24 (capsid, CA) is highly expressed and conserved in HIV-1. Its epitopes are frequently recognized by CD8+ T cells, and multiple HLA class I restricted epitopes have been characterized in this protein. Studying p24 predictions is therefore relevant both for immunology and vaccine design.',
      viewer: {
        loading: 'Loading molecular viewer…',
        fallback: 'Molecular viewer unavailable.',
        cartoon: 'Cartoon',
        surface: 'Surface',
        reset: 'Reset camera',
        expand: 'Expand molecular viewer',
        collapse: 'Close expanded molecular viewer',
        source: 'Source: RCSB PDB 3H47 — HIV-1 capsid hexamer.',
        pdb: 'PDB 3H47',
      },
      schematic: 'Location of p24 within HIV-1',
      notes:
        "This is p24, the protein that builds the viral capsid. It is essential to the virus's structure, stays highly conserved, and its epitopes are frequently recognized by CD8+ T cells—making it very relevant for both immunology and vaccine design.",
    },
    s03: {
      label: '03 / Data preparation',
      title: 'From Protein to Sequence',
      steps: [
        { key: 'uniprot', title: 'UniProt', caption: 'P04591' },
        { key: 'gag', title: 'Gag polyprotein', caption: '500 aa' },
        { key: 'p24', title: 'p24 region', caption: '133–363' },
        { key: 'fasta', title: 'FASTA', caption: '231 aa' },
      ],
      refs: {
        accession: 'UniProt accession',
        organism: 'Organism',
        organismValue: 'HIV-1, isolate HXB2',
        gag: 'Gag polyprotein',
        gagValue: '500 amino acids',
        capsid: 'Capsid region',
        capsidValue: 'positions 133–363',
        length: 'p24 length',
        lengthValue: '231 amino acids',
      },
      params: {
        title: 'Study parameters',
        hla: 'HLA class I',
        peptide: 'Peptide length',
        peptideValue: '9 amino acids',
        alleles: 'Alleles',
      },
      numeric: {
        length: '231 aa',
        peptide: '9 aa',
        alleles: '3 HLA alleles',
      },
      fasta: {
        title: 'FASTA preview',
        copy: 'Copy FASTA',
        copied: 'Copied',
        open: 'Open on UniProt',
        pending: '231 amino-acid p24 sequence from UniProt P04591.',
      },
      notes:
        'Now we prepare the input data. We take the HIV-1 Gag protein from UniProt which is 500 amino acids long and zoom in on the p24 region—about 231 amino acids long. From that sequence, we slice 9-amino-acid fragments and test them against three common HLA types so every tool starts from the exact same input.',
    },
    s04: {
      label: '04 / Prediction methods',
      title: 'Two Prediction Approaches',
      syfpeithi: {
        name: 'SYFPEITHI',
        short: 'Motif-based scoring',
        points: [
          'Motif-based scoring.',
          'Position-specific amino acid preferences.',
          'Higher scores indicate better predicted compatibility.',
        ],
        link: 'Open SYFPEITHI',
      },
      iedb: {
        name: 'IEDB',
        short: 'MHC class I binding prediction',
        points: [
          'MHC class I binding prediction.',
          'Percentile rank.',
          'Lower percentile ranks indicate stronger predicted binding.',
          'IC50 when supported by the selected prediction method.',
        ],
        link: 'Open IEDB',
      },
      workflow: 'Same sequence + Same alleles + Same peptide length',
      workflowResult: 'Comparable predictions',
      note: 'SYFPEITHI and IEDB use different scales — the two tools are not summed or averaged.',
      notes:
        "we did use **two independent approaches**: **SYFPEITHI**, which is motif-based where a **higher score** means better compatibility, and **IEDB**, which predicts MHC class I binding using a **percentile rank** (where a lower rank indicates stronger binding). Because their scales differ, we don't average the scores—instead, we compare the **top-ranked candidates** identified by both tools using the exact same sequence, alleles, and peptide length",
    },
    s05: {
      label: '05 / Results — SYFPEITHI',
      title: 'SYFPEITHI Predictions',
      tabs: {
        allele: 'HLA allele',
      },
      chart: {
        score: 'Score',
        rank: 'Rank',
        peptide: 'Peptide',
        viewChart: 'Chart view',
        viewTable: 'Table view',
        pending: 'Prediction results pending.',
        pendingBody:
          'Populate src/data/results.ts with verified SYFPEITHI outputs to display ranked predictions here.',
      },
      notes:
        "These are the seven highest-scoring SYFPEITHI 9-mers for each allele. The top scores are 75.0 for HLA-A*02:01, 67.7 for HLA-A*03:01, and 66.7 for HLA-B*07:02. These motif-based scores help prioritize candidates but do not demonstrate binding or a T-cell response.",
    },
    s06: {
      label: '06 / Results — IEDB',
      title: 'IEDB Predictions',
      chart: {
        rank: 'Percentile rank',
        ic50: 'IC50 (nM)',
        method: 'Method',
        pending: 'Prediction results pending.',
        pendingBody:
          'Populate src/data/results.ts with verified IEDB outputs to display ranked predictions here. Lower percentile ranks indicate stronger predicted binding.',
      },
      notes:
        "These IEDB predictions use NetMHCpan EL 4.1; lower percentile rank means stronger predicted binding. The best ranks are 0.07 for HLA-B*07:02, 0.25 for HLA-A*03:01, and 0.36 for HLA-A*02:01. No IC50 values were supplied, so these remain predictions rather than experimental binding measurements.",
    },
    s07: {
      label: '07 / Comparison',
      title: 'Finding the Overlap',
      intro:
        'Comparing top-seven predictions per allele across both methods. Overlaps are calculated from the loaded dataset only.',
      venn: {
        syfpeithi: 'SYFPEITHI',
        iedb: 'IEDB',
        overlap: 'Shared',
      },
      heatmap: {
        title: 'Peptide × HLA',
        score: 'Evidence',
        pending: 'Not enough data to build the heatmap yet.',
      },
      selected: {
        title: 'Selected intersection',
        commonPeptides: 'Common peptides',
        pending: 'No shared top-ranked peptides yet.',
      },
      notes:
        "Comparing the top-seven sets by peptide sequence, six peptides overlap for HLA-B*07:02, four for HLA-A*03:01, and two for HLA-A*02:01. This cross-method agreement helps prioritize follow-up candidates, but it does not confirm biological activity.",
    },
    s08: {
      label: '08 / Candidate selection',
      title: 'Selecting a Candidate',
      sequence: 'Peptide sequence',
      score: 'SYFPEITHI score',
      percentile: 'IEDB percentile',
      alleles: 'HLA alleles',
      agreement: 'Method agreement',
      rationale: 'Selection rationale',
      pending: 'Candidate selection pending.',
      pendingBody:
        'Load SYFPEITHI and IEDB results in src/data/results.ts to enable candidate selection.',
      disclaimer:
        'Candidates are computational predictions — not validated vaccine components.',
      rationalePoints: [
        'Favorable prediction scores.',
        'Agreement between methods.',
        'Potential binding across multiple alleles.',
      ],
      notes:
        "The shortlist brings together three candidates with support from both prediction methods. One is supported for HLA-B*07:02, one appears across HLA-A*02:01 and B*07:02, and one is supported for A*02:01. Their best SYFPEITHI score is 66.7, with IEDB percentile ranks of 0.07, 0.33, and 0.63. These are prediction values, not measured binding or immunogenicity.",
    },
    s09: {
      label: '09 / Validation',
      title: 'Beyond In Silico',
      stages: [
        { key: 'binding', title: 'HLA binding assay', caption: 'BINDING ASSAY' },
        { key: 'tcell', title: 'T-cell response', caption: 'CELLULAR ASSAY' },
        { key: 'natural', title: 'Natural presentation', caption: 'NATURAL PRESENTATION' },
        { key: 'confirmation', title: 'Further evaluation', caption: 'FURTHER EVALUATION' },
      ],
      stageDetails: {
        binding:
          "Confirm the peptide's binding to the targeted HLA molecule.",
        tcell:
          'Evaluate whether CD8+ T cells recognize the candidate peptide.',
        natural:
          'Verify whether the peptide is naturally processed and presented by HLA-I.',
        confirmation:
          'Assess the relevance of the candidate for future vaccine research.',
      },
      visualAlts: {
        binding: 'HLA-A2 presenting peptide LLLGIGILV, RCSB PDB 7ZUC',
        tcell: 'T-cell response assay diagram',
        natural: 'Natural antigen presentation diagram',
        confirmation: 'Immune evaluation and vaccine follow-up diagram',
      },
      zoomImage: 'Zoom image',
      closeImage: 'Close enlarged image',
      openOriginal: 'Open original image',
      unavailableImage: 'Image unavailable inline. Open the external reference.',
      notes:
        "The results file contains prediction scores, not assay measurements. Use the leading candidates from the previous slide to introduce the validation pathway: first confirm binding to the targeted HLA, then test CD8+ T-cell recognition and natural processing and presentation. Further evaluation can assess relevance to vaccine research. These are proposed next steps, not completed experiments.",
    },
    s10: {
      label: '10 / Conclusion',
      title: 'From Prediction to Validation',
      findings: {
        title: 'Key findings',
        pending: 'Findings will appear here once predictions are loaded.',
      },
      limitations: {
        title: 'Limitations',
        points: [
          'Computational predictions are not experimental evidence.',
          'Limited HLA allele coverage.',
          'Binding does not guarantee immunogenicity.',
          'Viral sequence diversity.',
        ],
      },
      perspectives: {
        title: 'Perspectives',
        points: [
          'Experimental validation.',
          'Broader HLA analysis.',
          'Further research.',
        ],
      },
      finalStatement: 'From computational prediction to experimental validation.',
      thanks: 'Thank you',
      questions: 'Questions?',
      notes:
        "To conclude, computational predictions are a starting point, not proof—binding doesn't guarantee a real T-cell response, and our coverage is still limited to a few HLA alleles and viral diversity. Moving forward, these candidates need lab validation, broader allele testing, and further study.",
    },
  },
  footer: {
    slide: 'Slide',
    of: 'of',
    keyboardHint: 'Navigate with ← → · Space · Home/End · N notes · O overview · F fullscreen',
  },
};

export type Translation = typeof en;
