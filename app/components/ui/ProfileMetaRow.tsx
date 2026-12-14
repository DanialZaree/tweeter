import { MapPin, Link2, Cake, Calendar } from 'lucide-react';

interface ProfileMetaRowProps {
  location?: string | null;
  website?: string | null;
  birthDate?: Date | string | null;
  createdAt?: Date | string | null;
}

function formatWebsiteDisplay(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

function getSafeHref(url: string): string | null {
  try {
    const raw = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch {
    return null;
  }
  return null;
}

export default function ProfileMetaRow({
  location,
  website,
  birthDate,
  createdAt,
}: ProfileMetaRowProps) {
  const safeWebsite = website ? getSafeHref(website) : null;

  const formattedBirthDate = birthDate
    ? new Date(birthDate).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : null;

  const formattedJoined = createdAt
    ? new Date(createdAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : null;

  if (!location && !safeWebsite && !formattedBirthDate && !formattedJoined) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2.5 text-text-muted text-xs sm:text-[13px]">
      {location && (
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-4 h-4 shrink-0" />
          <span>{location}</span>
        </span>
      )}
      {safeWebsite && website && (
        <a
          href={safeWebsite}
          target="_blank"
          rel="ugc noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#1d9bf0] hover:underline max-w-56 truncate"
        >
          <Link2 className="w-4 h-4 shrink-0 text-text-muted" />
          <span className="truncate">{formatWebsiteDisplay(website)}</span>
        </a>
      )}
      {formattedBirthDate && (
        <span className="inline-flex items-center gap-1.5">
          <Cake className="w-4 h-4 shrink-0" />
          <span>Born {formattedBirthDate}</span>
        </span>
      )}
      {formattedJoined && (
        <span suppressHydrationWarning className="inline-flex items-center gap-1.5">
          <Calendar className="w-4 h-4 shrink-0" />
          <span>Joined {formattedJoined}</span>
        </span>
      )}
    </div>
  );
}
