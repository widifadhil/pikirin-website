export const CATEGORIES = {
  'what-if': {
    label: 'Extreme What If',
    short: 'What If',
    blurb: 'Skenario hipotetis ekstrem: apa yang terjadi kalau satu aturan dunia tiba-tiba berubah?',
    accent: 'var(--color-spark)',
  },
  comparison: {
    label: 'Cinematic Comparison',
    short: 'Comparison',
    blurb: 'Dari yang paling kecil sampai paling ekstrem, disandingkan berdampingan supaya skalanya terasa.',
    accent: 'var(--color-wonder)',
  },
  curiosity: {
    label: 'Science Curiosity',
    short: 'Curiosity',
    blurb: 'Pertanyaan sehari-hari yang ternyata jawabannya jauh lebih seru dari dugaan.',
    accent: 'var(--color-lilac)',
  },
  experiment: {
    label: 'Special Experiments',
    short: 'Experiments',
    blurb: 'Format khusus dan eksperimen visual di luar seri reguler.',
    accent: 'var(--color-cream)',
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[];
