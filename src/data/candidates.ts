import { getCandidatePeptides } from './results';

/**
 * Candidate selection derives from results.ts automatically.
 * Kept as a separate file for clarity and future overrides.
 */
export function getTopCandidates(limit = 3) {
  return getCandidatePeptides().slice(0, limit);
}
