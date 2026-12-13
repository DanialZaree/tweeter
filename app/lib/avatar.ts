function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = input.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export function getGradientFromName(userName?: string | null): string {
  if (!userName) return 'bg-linear-to-br from-slate-500 via-zinc-700 to-slate-900';

  const gradients = [
    'bg-linear-to-br from-fuchsia-500 via-rose-500 to-amber-400',
    'bg-linear-to-br from-cyan-400 via-blue-600 to-violet-700',
    'bg-linear-to-br from-emerald-400 via-teal-500 to-sky-600',
    'bg-linear-to-br from-violet-600 via-fuchsia-500 to-pink-400',
    'bg-linear-to-br from-amber-400 via-orange-500 to-rose-600',
    'bg-linear-to-br from-lime-400 via-emerald-500 to-cyan-600',
    'bg-linear-to-br from-indigo-500 via-purple-600 to-rose-500',
    'bg-linear-to-br from-sky-400 via-indigo-500 to-fuchsia-600',
  ];

  const index = hashString(userName) % gradients.length;
  return gradients[index];
}

interface MeshPalette {
  base: string;
  spot1: string;
  spot2: string;
  spot3: string;
}

const AVATAR_MESH_PALETTES: MeshPalette[] = [
  // Cyber Orchid
  { base: '#1e1038', spot1: '#f43f5e', spot2: '#a855f7', spot3: '#38bdf8' },
  // Solar Flare
  { base: '#2b0f18', spot1: '#fb923c', spot2: '#ec4899', spot3: '#facc15' },
  // Hyper Mint
  { base: '#06282b', spot1: '#2dd4bf', spot2: '#22c55e', spot3: '#38bdf8' },
  // Electric Cobalt
  { base: '#0c1438', spot1: '#3b82f6', spot2: '#8b5cf6', spot3: '#06b6d4' },
  // Acid Lime & Violet
  { base: '#18182f', spot1: '#a3e635', spot2: '#6366f1', spot3: '#14b8a6' },
  // Velvet Sunset
  { base: '#240b24', spot1: '#f97316', spot2: '#e11d48', spot3: '#c084fc' },
  // Aurora Prism
  { base: '#0b1d2e', spot1: '#34d399', spot2: '#818cf8', spot3: '#f472b6' },
  // Neon Tangerine
  { base: '#2a120a', spot1: '#fbbf24', spot2: '#f43f5e', spot3: '#fb7185' },
  // Deep Iridescent
  { base: '#12102b', spot1: '#c026d3', spot2: '#2563eb', spot3: '#2dd4bf' },
  // Peach Chrome
  { base: '#231120', spot1: '#fda4af', spot2: '#a855f7', spot3: '#fb923c' },
];

export const AVATAR_NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.15' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export const AVATAR_DITHER_PATTERN =
  'radial-gradient(rgba(255,255,255,0.28) 0.6px, transparent 0.6px), radial-gradient(rgba(0,0,0,0.32) 0.6px, transparent 0.6px)';

/**
 * Deterministic multi-layered trendy mesh gradient background for fallback avatars.
 */
export function getAvatarMeshBackground(seed?: string | null): string {
  const key = (seed || 'boblo').trim().toLowerCase();
  const h = hashString(key);
  const palette = AVATAR_MESH_PALETTES[h % AVATAR_MESH_PALETTES.length];

  // Vary focal positions & angle slightly per username for unique look
  const x1 = 15 + (h % 25);
  const y1 = 12 + ((h >> 3) % 25);
  const x2 = 70 + ((h >> 5) % 22);
  const y2 = 18 + ((h >> 7) % 30);
  const x3 = 35 + ((h >> 9) % 35);
  const y3 = 75 + ((h >> 11) % 20);
  const angle = h % 360;

  return [
    `radial-gradient(circle at ${x1}% ${y1}%, ${palette.spot1} 0%, transparent 62%)`,
    `radial-gradient(circle at ${x2}% ${y2}%, ${palette.spot2} 0%, transparent 64%)`,
    `radial-gradient(circle at ${x3}% ${y3}%, ${palette.spot3} 0%, transparent 65%)`,
    `linear-gradient(${angle}deg, ${palette.base} 0%, ${palette.spot2}88 100%)`,
  ].join(', ');
}

/**
 * Deterministic widescreen trendy mesh gradient background for fallback profile banners.
 */
export function getBannerMeshBackground(seed?: string | null): string {
  const key = (seed || 'boblo').trim().toLowerCase();
  const h = hashString(key);
  const palette = AVATAR_MESH_PALETTES[h % AVATAR_MESH_PALETTES.length];

  const x1 = 10 + (h % 22);
  const y1 = 18 + ((h >> 3) % 30);
  const x2 = 46 + ((h >> 5) % 20);
  const y2 = 62 + ((h >> 7) % 28);
  const x3 = 76 + ((h >> 9) % 18);
  const y3 = 20 + ((h >> 11) % 35);
  const angle = 115 + (h % 55);

  return [
    `radial-gradient(ellipse 58% 95% at ${x1}% ${y1}%, ${palette.spot1} 0%, transparent 68%)`,
    `radial-gradient(ellipse 55% 90% at ${x2}% ${y2}%, ${palette.spot2} 0%, transparent 70%)`,
    `radial-gradient(ellipse 52% 95% at ${x3}% ${y3}%, ${palette.spot3} 0%, transparent 68%)`,
    `linear-gradient(${angle}deg, ${palette.base} 0%, ${palette.spot2}66 55%, ${palette.base} 100%)`,
  ].join(', ');
}
