'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import {
  AVATAR_DITHER_PATTERN,
  AVATAR_NOISE_SVG,
  getAvatarMeshBackground,
} from '@/app/lib/avatar';
import { useImageModalStore } from '@/app/store/useImageModalStore';

interface AvatarProps {
  name?: string | null;
  image?: string | null;
  className?: string | null;
  size?: number;
  expandable?: boolean;
}

export default function Avatar({
  name,
  image,
  size = 96,
  className = '',
  expandable = false,
}: AvatarProps) {
  const { open } = useImageModalStore();

  const meshBackground = useMemo(() => {
    return image ? undefined : getAvatarMeshBackground(name);
  }, [name, image]);

  const initial = name?.charAt(0)?.toUpperCase() ?? 'U';

  const handleClick = (e: React.MouseEvent) => {
    if (expandable && image) {
      e.preventDefault();
      e.stopPropagation();
      open(image);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`relative flex justify-center items-center rounded-full overflow-hidden font-bold text-white shrink-0 w-full h-full ${
        expandable && image ? 'cursor-pointer hover:opacity-95' : ''
      } ${image ? 'bg-sky-500' : ''} ${className ?? ''}`}
      style={{
        fontSize: `${size / 2.5}px`,
        ...(meshBackground
          ? {
              backgroundColor: '#11161d',
              backgroundImage: meshBackground,
              boxShadow:
                'inset 0 1px 1.5px rgba(255,255,255,0.32), inset 0 -3px 8px rgba(0,0,0,0.35)',
            }
          : {}),
      }}
    >
      {image ? (
        <Image
          src={image}
          width={size}
          height={size}
          loading="eager"
          alt={name ?? 'Avatar'}
          className="w-full h-full object-cover"
          crossOrigin="anonymous"
        />
      ) : (
        <>
          {/* Ordered dither dot-matrix texture */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45 mix-blend-overlay"
            style={{
              backgroundImage: AVATAR_DITHER_PATTERN,
              backgroundSize: '3px 3px',
              backgroundPosition: '0 0, 1.5px 1.5px',
            }}
          />
          {/* Fine film-grain noise layer */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 mix-blend-soft-light"
            style={{
              backgroundImage: AVATAR_NOISE_SVG,
              backgroundSize: '96px 96px',
            }}
          />
          <span className="relative z-10 leading-none translate-y-[0.12em] select-none drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            {initial}
          </span>
        </>
      )}
    </div>
  );
}
