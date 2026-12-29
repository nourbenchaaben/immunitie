export interface SlideMeta {
  id: string;
  durationSec: number;
}

export const TOTAL_DURATION_TARGET_SEC = 600;

export const SLIDES: SlideMeta[] = [
  { id: 'intro', durationSec: 60 },
  { id: 'protein', durationSec: 70 },
  { id: 'sequence', durationSec: 60 },
  { id: 'methods', durationSec: 60 },
  { id: 'syfpeithi', durationSec: 55 },
  { id: 'iedb', durationSec: 55 },
  { id: 'comparison', durationSec: 90 },
  { id: 'candidates', durationSec: 60 },
  { id: 'validation', durationSec: 55 },
  { id: 'conclusion', durationSec: 35 },
];
