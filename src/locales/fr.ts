import type { Translation } from './en';

export const fr: Translation = {
  meta: {
    title: 'Molecular Discovery',
    projectLabel: 'VIH-1 | HLA Classe I',
    brand: 'Molecular Discovery',
  },
  controls: {
    previous: 'Précédent',
    next: 'Suivant',
    overview: 'Vue d’ensemble',
    fullscreen: 'Plein écran',
    exitFullscreen: 'Quitter le plein écran',
    notes: 'Notes du présentateur',
    references: 'Références',
    close: 'Fermer',
    timer: 'Minuteur',
    startTimer: 'Démarrer',
    pauseTimer: 'Pause',
    resetTimer: 'Réinitialiser',
    restart: 'Redémarrer la présentation',
    language: 'Langue',
  },
  overview: { title: 'Vue d’ensemble' },
  notes: { title: 'Notes du présentateur', duration: 'Durée suggérée', seconds: 'sec' },
  references: { title: 'Références scientifiques' },
  slides: {
    s01: {
      label: '01 / Pathogène',
      title: 'Prédiction In Silico des Épitopes HLA Classe I',
      subtitle: 'Exploration de la Gag p24 du VIH-1',
      bullets: [
        'Le VIH-1 est un virus de l’immunodéficience humaine.',
        'Il cible principalement les cellules T CD4+.',
        'L’immunité cellulaire joue un rôle important dans la réponse immunitaire.',
      ],
      annotations: {
        envelope: 'Enveloppe — coque glyco-protéique',
        capsid: 'Capside — cœur p24',
        genome: 'Matériel génétique — ARN',
      },
      placeholders: {
        names: 'Nour Benchaaben and Dorra Rekik',
        university: 'ISBST',
        program: 'Immunology and Genetics of Infections',
        year: '2026–2027',
      },
      notes:
        "Bienvenue. Cette présentation explore la prédiction computationnelle d’épitopes HLA classe I à partir de la Gag p24 du VIH-1. Nous verrons la protéine, la séquence, deux approches de prédiction et la voie vers la validation expérimentale.",
    },
    s02: {
      label: '02 / Protéine cible',
      title: 'Gag p24 — La Capside Virale',
      bullets: [
        'Composant structural majeur de la capside virale.',
        'Rôle essentiel dans la structure virale.',
        'Contient des régions conservées.',
        'Pertinente pour les réponses immunitaires CD8+.',
      ],
      why: 'Pourquoi p24 ?',
      whyBody:
        'La p24 (capside, CA) est fortement exprimée et conservée chez le VIH-1. Ses épitopes sont fréquemment reconnus par les cellules T CD8+, et plusieurs épitopes HLA classe I y ont été caractérisés. Étudier p24 est donc pertinent pour l’immunologie et la conception vaccinale.',
      viewer: {
        loading: 'Chargement du visualiseur moléculaire…',
        fallback: 'Visualiseur moléculaire indisponible.',
        cartoon: 'Ruban',
        surface: 'Surface',
        reset: 'Réinitialiser la caméra',
        expand: 'Agrandir le visualiseur moléculaire',
        collapse: 'Fermer le visualiseur moléculaire agrandi',
        source: 'Source : RCSB PDB 3H47 — hexamère de capside VIH-1.',
        pdb: 'PDB 3H47',
      },
      schematic: 'Localisation de p24 dans le VIH-1',
      notes:
        "Voici p24 — la protéine de capside du VIH-1, structure PDB 3H47. Remarquez l’arrangement hexamérique caractéristique de la capside mature. p24 est une cible très étudiée pour sa double importance structurale et immunologique.",
    },
    s03: {
      label: '03 / Préparation des données',
      title: 'De la Protéine à la Séquence',
      steps: [
        { key: 'uniprot', title: 'UniProt', caption: 'P04591' },
        { key: 'gag', title: 'Polyprotéine Gag', caption: '500 aa' },
        { key: 'p24', title: 'Région p24', caption: '133–363' },
        { key: 'fasta', title: 'FASTA', caption: '231 aa' },
      ],
      refs: {
        accession: 'Accession UniProt',
        organism: 'Organisme',
        organismValue: 'VIH-1, isolat HXB2',
        gag: 'Polyprotéine Gag',
        gagValue: '500 acides aminés',
        capsid: 'Région capside',
        capsidValue: 'positions 133–363',
        length: 'Longueur p24',
        lengthValue: '231 acides aminés',
      },
      params: {
        title: 'Paramètres de l’étude',
        hla: 'HLA classe I',
        peptide: 'Longueur peptidique',
        peptideValue: '9 acides aminés',
        alleles: 'Allèles',
      },
      numeric: { length: '231 aa', peptide: '9 aa', alleles: '3 allèles HLA' },
      fasta: {
        title: 'Aperçu FASTA',
        copy: 'Copier FASTA',
        copied: 'Copié',
        open: 'Ouvrir sur UniProt',
        pending: 'Séquence p24 de 231 acides aminés issue de UniProt P04591.',
      },
      notes:
        "Le pipeline commence par une séquence protéique validée. p24 se situe aux positions 133–363 de la polyprotéine Gag. Chaque prédiction en aval dépend de cette extraction correcte — même séquence, même longueur, mêmes allèles HLA pour les deux outils.",
    },
    s04: {
      label: '04 / Méthodes de prédiction',
      title: 'Deux Approches de Prédiction',
      syfpeithi: {
        name: 'SYFPEITHI',
        short: 'Score basé sur des motifs',
        points: [
          'Score basé sur des motifs.',
          'Préférences d’acides aminés par position.',
          'Des scores plus élevés indiquent une meilleure compatibilité prédite.',
        ],
        link: 'Ouvrir SYFPEITHI',
      },
      iedb: {
        name: 'IEDB',
        short: 'Prédiction de liaison MHC classe I',
        points: [
          'Prédiction de liaison MHC classe I.',
          'Rang percentile.',
          'Des rangs plus faibles indiquent une liaison prédite plus forte.',
          'IC50 lorsque la méthode sélectionnée le fournit.',
        ],
        link: 'Ouvrir IEDB',
      },
      workflow: 'Même séquence + Mêmes allèles + Même longueur',
      workflowResult: 'Prédictions comparables',
      note: 'SYFPEITHI et IEDB utilisent des échelles différentes — les deux outils ne sont ni additionnés ni moyennés.',
      notes:
        "Nous avons volontairement utilisé deux méthodes indépendantes. SYFPEITHI est basé sur des motifs et retourne un score. IEDB renvoie un rang percentile et souvent une IC50. Leurs échelles diffèrent ; on n’additionne pas, on observe l’accord entre les rangs.",
    },
    s05: {
      label: '05 / Résultats — SYFPEITHI',
      title: 'Prédictions SYFPEITHI',
      tabs: { allele: 'Allèle HLA' },
      chart: {
        score: 'Score',
        rank: 'Rang',
        peptide: 'Peptide',
        viewChart: 'Vue graphique',
        viewTable: 'Vue tableau',
        pending: 'Résultats en attente.',
        pendingBody:
          'Renseignez src/data/results.ts avec des résultats SYFPEITHI vérifiés pour afficher les prédictions classées ici.',
      },
      notes:
        "Voici les sept 9-mères ayant les meilleurs scores SYFPEITHI pour chaque allèle. Les scores les plus élevés sont de 75,0 pour HLA-A*02:01, 67,7 pour HLA-A*03:01 et 66,7 pour HLA-B*07:02. Ces scores fondés sur des motifs aident à prioriser les candidats, mais ne démontrent ni la liaison ni une réponse des lymphocytes T.",
    },
    s06: {
      label: '06 / Résultats — IEDB',
      title: 'Prédictions IEDB',
      chart: {
        rank: 'Rang percentile',
        ic50: 'IC50 (nM)',
        method: 'Méthode',
        pending: 'Résultats en attente.',
        pendingBody:
          'Renseignez src/data/results.ts avec des résultats IEDB vérifiés pour afficher les prédictions classées ici. Des rangs plus faibles indiquent une liaison prédite plus forte.',
      },
      notes:
        "Ces prédictions IEDB utilisent NetMHCpan EL 4.1 ; un rang percentile plus faible indique une liaison prédite plus forte. Les meilleurs rangs sont de 0,07 pour HLA-B*07:02, 0,25 pour HLA-A*03:01 et 0,36 pour HLA-A*02:01. Aucune valeur d’IC50 n’a été fournie ; ces rangs ne sont pas des mesures expérimentales de liaison.",
    },
    s07: {
      label: '07 / Comparaison',
      title: 'Trouver le Recouvrement',
      intro:
        'Comparaison des sept meilleurs peptides par allèle entre les deux méthodes. Les recouvrements sont calculés depuis le jeu de données chargé.',
      venn: { syfpeithi: 'SYFPEITHI', iedb: 'IEDB', overlap: 'Communs' },
      heatmap: {
        title: 'Peptide × HLA',
        score: 'Évidence',
        pending: 'Pas assez de données pour construire la heatmap.',
      },
      selected: {
        title: 'Intersection sélectionnée',
        commonPeptides: 'Peptides communs',
        pending: 'Aucun peptide commun dans les meilleurs rangs.',
      },
      notes:
        "En comparant les sept premiers peptides de chaque méthode par séquence, six sont communs pour HLA-B*07:02, quatre pour HLA-A*03:01 et deux pour HLA-A*02:01. Cet accord entre les méthodes aide à prioriser les candidats pour les essais, mais ne confirme pas leur activité biologique.",
    },
    s08: {
      label: '08 / Sélection des candidats',
      title: 'Sélectionner un Candidat',
      sequence: 'Séquence peptidique',
      score: 'Score SYFPEITHI',
      percentile: 'Percentile IEDB',
      alleles: 'Allèles HLA',
      agreement: 'Accord entre méthodes',
      rationale: 'Justification du choix',
      pending: 'Sélection des candidats en attente.',
      pendingBody:
        'Chargez les résultats SYFPEITHI et IEDB dans src/data/results.ts pour activer la sélection.',
      disclaimer:
        'Les candidats sont des prédictions computationnelles — pas des composants vaccinaux validés.',
      rationalePoints: [
        'Scores de prédiction favorables.',
        'Accord entre les méthodes.',
        'Potentiel de liaison à plusieurs allèles.',
      ],
      notes:
        "La sélection réunit trois candidats soutenus par les deux méthodes de prédiction. L’un est soutenu pour HLA-B*07:02, un autre apparaît pour HLA-A*02:01 et B*07:02, et le troisième est soutenu pour A*02:01. Leur meilleur score SYFPEITHI est de 66,7 ; les rangs percentiles IEDB sont de 0,07, 0,33 et 0,63. Ce sont des valeurs de prédiction, pas des mesures de liaison ou d’immunogénicité.",
    },
    s09: {
      label: '09 / Validation',
      title: 'Au-delà de l’In Silico',
      stages: [
        { key: 'binding', title: 'Test de liaison HLA', caption: 'TEST DE LIAISON' },
        { key: 'tcell', title: 'Réponse des cellules T', caption: 'TEST CELLULAIRE' },
        { key: 'natural', title: 'Présentation naturelle', caption: 'PRÉSENTATION NATURELLE' },
        { key: 'confirmation', title: 'Évaluation complémentaire', caption: 'ÉVALUATION COMPLÉMENTAIRE' },
      ],
      stageDetails: {
        binding:
          'Confirmer la liaison du peptide à la molécule HLA ciblée.',
        tcell:
          'Évaluer si les lymphocytes T CD8+ reconnaissent le peptide candidat.',
        natural:
          'Vérifier si le peptide est naturellement traité et présenté par le HLA-I.',
        confirmation:
          'Évaluer la pertinence du candidat pour de futures recherches vaccinales.',
      },
      visualAlts: {
        binding: 'Suppression du CMH-I par ORF6 du SARS-CoV-2 et reconnaissance par les lymphocytes T cytotoxiques',
        tcell: 'Présentation des néoantigènes et immunothérapie anticancéreuse',
        natural: 'Développement et méthodes d’évaluation du vaccin contre le virus respiratoire syncytial',
        confirmation: 'Schéma d’évaluation immunitaire et de suivi vaccinal',
      },
      zoomImage: 'Agrandir l’image',
      closeImage: 'Fermer l’image agrandie',
      openOriginal: 'Ouvrir l’image originale',
      unavailableImage: 'Image indisponible ici. Ouvrir la référence externe.',
      notes:
        "Le fichier de résultats contient des scores de prédiction, pas des mesures expérimentales. Utilisez les candidats prioritaires de la diapositive précédente pour présenter les étapes de validation : confirmer d’abord la liaison au HLA ciblé, puis tester la reconnaissance par les lymphocytes T CD8+ et le traitement et la présentation naturels. Une évaluation complémentaire pourra déterminer leur intérêt pour la recherche vaccinale. Ce sont des étapes proposées, pas des expériences déjà réalisées.",
    },
    s10: {
      label: '10 / Conclusion',
      title: 'De la Prédiction à la Validation',
      findings: {
        title: 'Principaux résultats',
        pending: 'Les résultats apparaîtront ici après chargement.',
      },
      limitations: {
        title: 'Limites',
        points: [
          'Les prédictions computationnelles ne sont pas des preuves expérimentales.',
          'Couverture limitée des allèles HLA.',
          'La liaison ne garantit pas l’immunogénicité.',
          'Diversité des séquences virales.',
        ],
      },
      perspectives: {
        title: 'Perspectives',
        points: [
          'Validation expérimentale.',
          'Analyse HLA élargie.',
          'Recherches futures.',
        ],
      },
      finalStatement: 'De la prédiction computationnelle à la validation expérimentale.',
      thanks: 'Merci',
      questions: 'Questions ?',
      notes:
        "Les 42 résultats fournis comprennent sept peptides prédits pour chacun de trois allèles HLA par SYFPEITHI et IEDB NetMHCpan EL 4.1. La diapositive précédente présente la sélection soutenue par les deux méthodes de prédiction. Les échelles de scores diffèrent ; aucune valeur d’IC50 ni donnée expérimentale n’a été fournie. Ces candidats restent des hypothèses : il faut ensuite valider en laboratoire leur liaison, la reconnaissance par les lymphocytes T et leur présentation naturelle.",
    },
  },
  footer: {
    slide: 'Diapositive',
    of: 'sur',
    keyboardHint: 'Naviguer avec ← → · Espace · Début/Fin · N notes · O vue d’ensemble · F plein écran',
  },
};
