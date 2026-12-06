// Single source for brand facts used across pages. Edit here, not in components.
export const SITE = {
  name: 'Pikirin',
  tagline: 'Dunia Penuh Pertanyaan. Yuk, Pikirin!',
  brandLine: 'Hal kecil, pertanyaan besar.',
  description:
    'Pikirin adalah media hiburan sains digital asal Indonesia: animasi 3D sinematik, skenario hipotetis ekstrem, dan perbandingan visual yang bikin penasaran.',
  email: 'pikirin.media@gmail.com',
  youtube: {
    name: 'Pikirin!',
    channelId: 'UCRC9I3HAj1Vm0z784aZoQXQ',
    url: 'https://www.youtube.com/channel/UCRC9I3HAj1Vm0z784aZoQXQ',
  },
  // Hidden until official URLs exist. Set a URL string to show the link.
  socials: {
    instagram: null as string | null,
    tiktok: null as string | null,
  },
  publisher: {
    name: 'Pikirin Publisher',
    scopes: [
      'https://www.googleapis.com/auth/youtube.upload',
      'https://www.googleapis.com/auth/youtube.readonly',
    ],
  },
  // Date shown on the privacy policy and terms. Update when either changes.
  policyUpdated: '2026-12-06',
} as const;
