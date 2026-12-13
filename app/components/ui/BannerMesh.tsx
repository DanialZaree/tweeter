import {
  AVATAR_DITHER_PATTERN,
  AVATAR_NOISE_SVG,
  getBannerMeshBackground,
} from '@/app/lib/avatar';

interface BannerMeshProps {
  seed?: string | null;
}

export default function BannerMesh({ seed }: BannerMeshProps) {
  const meshBackground = getBannerMeshBackground(seed);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        backgroundColor: '#0b0f14',
        backgroundImage: meshBackground,
      }}
    >
      {/* Ordered dither dot-matrix texture */}
      <span
        className="absolute inset-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: AVATAR_DITHER_PATTERN,
          backgroundSize: '4px 4px',
          backgroundPosition: '0 0, 2px 2px',
        }}
      />
      {/* Fine film-grain noise layer */}
      <span
        className="absolute inset-0 opacity-45 mix-blend-soft-light"
        style={{
          backgroundImage: AVATAR_NOISE_SVG,
          backgroundSize: '140px 140px',
        }}
      />
      {/* Subtle dark vignette along bottom edge */}
      <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/[0.04]" />
    </div>
  );
}
