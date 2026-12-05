import projects from '@/data/projects.json';

// Figures calculated from the project data, shared by every page that shows them.

/**
 * Local and government funding sources, not counted as donors
 * (Product Owner, Brief 003 donor count decision, 2026-12-05).
 */
const NON_DONOR_SOURCES = new Set([
  'Al-Mansoura District',
  'Local Council',
  'Government',
  'Government Support',
  'Community Contributions',
]);

/**
 * Number of donors: distinct English donor names in the project data, trimmed,
 * blanks and the local and government sources excluded. Names are not merged in
 * code: duplicate names are corrected in the data (/admin), and the count follows.
 */
export function donorCount(): number {
  const names = new Set<string>();
  for (const p of projects) {
    const name = (p.donor_en ?? '').trim();
    if (name && !NON_DONOR_SOURCES.has(name)) names.add(name);
  }
  return names.size;
}
