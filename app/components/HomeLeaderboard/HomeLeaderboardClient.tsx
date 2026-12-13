'use client';

import Link from 'next/link';
import type { LeaderboardData, LeaderboardEntry } from '@/app/lib/gamification';
import { TIER_ICON_COMPONENTS } from '../TierIcons';
import Avatar from '../ui/Avatar';
import VerifiedBadge, { isDanial } from '../ui/VerifiedBadge';

const PILLAR_CONFIG: Record<
  1 | 2 | 3,
  {
    heightClass: string;
    pillarBg: string;
    pillarBorder: string;
    numberColor: string;
    avatarSizeClass: string;
    avatarPx: number;
  }
> = {
  1: {
    heightClass: 'h-28 sm:h-34',
    pillarBg: 'bg-linear-to-b from-amber-400 via-amber-500 to-amber-700/90',
    pillarBorder: 'border-t border-x border-amber-300/60',
    numberColor: 'text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]',
    avatarSizeClass: 'w-16 h-16 sm:w-20 sm:h-20',
    avatarPx: 80,
  },
  2: {
    heightClass: 'h-22 sm:h-26',
    pillarBg: 'bg-linear-to-b from-slate-300 via-slate-400 to-slate-600/90',
    pillarBorder: 'border-t border-x border-slate-200/50',
    numberColor: 'text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]',
    avatarSizeClass: 'w-13 h-13 sm:w-16 sm:h-16',
    avatarPx: 64,
  },
  3: {
    heightClass: 'h-17 sm:h-20',
    pillarBg: 'bg-linear-to-b from-orange-400 via-amber-600 to-orange-800/90',
    pillarBorder: 'border-t border-x border-orange-300/50',
    numberColor: 'text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]',
    avatarSizeClass: 'w-12 h-12 sm:w-15 sm:h-15',
    avatarPx: 60,
  },
};

function PodiumColumn({
  rank,
  entry,
  isCurrentUser,
}: {
  rank: 1 | 2 | 3;
  entry?: LeaderboardEntry;
  isCurrentUser: boolean;
}) {
  const cfg = PILLAR_CONFIG[rank];

  if (!entry) {
    return (
      <div className="flex flex-col items-center justify-end flex-1 min-w-0">
        <div
          className={`w-full max-w-36 rounded-t-2xl border-t border-x border-white/10 bg-white/[0.03] flex items-center justify-center ${cfg.heightClass}`}
        >
          <span className="text-2xl sm:text-3xl font-extrabold text-white/15 tabular-nums">
            {rank}
          </span>
        </div>
      </div>
    );
  }

  const TierIcon =
    TIER_ICON_COMPONENTS[entry.tier.iconType] || TIER_ICON_COMPONENTS['chess-queen'];

  return (
    <Link
      href={`/${encodeURIComponent(entry.userName)}`}
      className="group flex flex-col items-center justify-end flex-1 min-w-0"
    >
      {/* Name */}
      <div className="flex items-center justify-center gap-1 max-w-full px-1 mb-2">
        <span className="font-bold text-xs sm:text-sm text-white truncate group-hover:underline underline-offset-2">
          {entry.name || entry.userName}
        </span>
        {isDanial(entry.userName) && <VerifiedBadge className="size-3.5" />}
      </div>

      {/* Avatar with tier ring + corner tier badge */}
      <div className="relative mb-2.5">
        <div
          className={`rounded-full outline-[2.5px] outline-offset-[3px] overflow-hidden shadow-lg transition-transform duration-200 group-hover:scale-105 ${cfg.avatarSizeClass}`}
          style={{ outlineColor: entry.tier.color }}
        >
          <Avatar
            name={entry.name || entry.userName}
            image={entry.avatar}
            size={cfg.avatarPx}
            className="w-full h-full"
          />
        </div>
        <span
          className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#0d1117] border border-white/15 flex items-center justify-center shadow-md"
          title={`${entry.tier.name} · Lvl ${entry.level}`}
        >
          <TierIcon className="w-3.5 h-3.5" style={{ color: entry.tier.color }} />
        </span>
      </div>

      {/* XP Pill sitting right on top of the pillar */}
      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white text-neutral-950 font-extrabold text-[11px] sm:text-xs shadow-md mb-2 tabular-nums">
        <span>{entry.xp.toLocaleString()} XP</span>
      </div>

      {/* Stepped 3D Pedestal Pillar */}
      <div
        className={`relative w-full max-w-36 rounded-t-2xl flex flex-col items-center justify-center overflow-hidden shadow-[0_-8px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:brightness-110 ${cfg.heightClass} ${cfg.pillarBg} ${cfg.pillarBorder}`}
      >
        <span
          className={`relative z-10 font-black tabular-nums leading-none ${
            rank === 1 ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'
          } ${cfg.numberColor}`}
        >
          {rank}
        </span>
        {isCurrentUser && (
          <span className="relative z-10 mt-1 px-1.5 py-0.5 rounded-full bg-black/35 text-[10px] font-bold text-white leading-none">
            You
          </span>
        )}
      </div>
    </Link>
  );
}

function RankedRow({
  entry,
  isCurrentUser,
}: {
  entry: LeaderboardEntry;
  isCurrentUser: boolean;
}) {
  const TierIcon =
    TIER_ICON_COMPONENTS[entry.tier.iconType] || TIER_ICON_COMPONENTS['chess-queen'];
  const paddedRank = String(entry.rank).padStart(2, '0');

  return (
    <div className="flex items-center gap-3">
      <span className="w-6 text-right text-xs sm:text-sm font-bold text-text-muted tabular-nums shrink-0">
        {paddedRank}
      </span>

      <Link
        href={`/${encodeURIComponent(entry.userName)}`}
        className={`group flex-1 min-w-0 flex items-center justify-between gap-3 px-3 sm:px-3.5 py-2.5 rounded-2xl border transition-colors ${
          isCurrentUser
            ? 'bg-[#1d9bf0]/[0.08] border-[#1d9bf0]/50'
            : 'bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/15'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-full outline-2 outline-offset-2 overflow-hidden shrink-0"
            style={{ outlineColor: entry.tier.color }}
          >
            <Avatar
              name={entry.name || entry.userName}
              image={entry.avatar}
              size={36}
              className="w-full h-full"
            />
          </div>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-semibold text-sm text-white truncate group-hover:underline underline-offset-2">
                {entry.name || entry.userName}
              </span>
              {isDanial(entry.userName) && <VerifiedBadge className="size-3.5" />}
              {isCurrentUser && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#1d9bf0]/20 text-[#1d9bf0] leading-none shrink-0">
                  You
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-text-muted tabular-nums">
              <TierIcon className="w-3 h-3 shrink-0" style={{ color: entry.tier.color }} />
              <span>{entry.xp.toLocaleString()} XP</span>
            </div>
          </div>
        </div>

        <div className="text-right shrink-0 tabular-nums">
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06]"
            style={{ color: entry.tier.color }}
          >
            Lvl {entry.level}
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function HomeLeaderboardClient({
  data,
  currentUserId,
}: {
  data: LeaderboardData;
  currentUserId?: string;
}) {
  const { entries, currentUserEntry } = data;
  const first = entries[0];
  const second = entries[1];
  const third = entries[2];
  const rest = entries.slice(3);

  const showPinnedCurrentUser =
    !!currentUserEntry && !entries.some((e) => e.id === currentUserEntry.id);

  return (
    <section id="leaderboard" className="flex flex-col gap-3 scroll-mt-20">
      <div className="rounded-3xl bg-[#0d1117] border border-white/10 overflow-hidden shadow-xl">
        {/* Podium Stage */}
        <div className="relative px-4 pt-4 pb-0 overflow-hidden bg-[#0d1117]">
          {/* Header */}
          <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
            <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Leader Board
            </h2>
          </div>

          {entries.length === 0 ? (
            <div className="pb-10 pt-4 text-center text-sm text-text-muted">
              No ranked creators yet. Publish posts and earn likes to climb the board.
            </div>
          ) : (
            <div className="relative z-10 flex items-end justify-center gap-2.5 sm:gap-4 max-w-md mx-auto pt-1">
              <PodiumColumn
                rank={2}
                entry={second}
                isCurrentUser={second?.id === currentUserId}
              />
              <PodiumColumn
                rank={1}
                entry={first}
                isCurrentUser={first?.id === currentUserId}
              />
              <PodiumColumn
                rank={3}
                entry={third}
                isCurrentUser={third?.id === currentUserId}
              />
            </div>
          )}
        </div>

        {/* Lower Ranked Sheet (#04 - #10) */}
        {(rest.length > 0 || showPinnedCurrentUser) && (
          <div className="bg-[#090c11] border-t border-white/10 rounded-t-3xl px-3.5 sm:px-5 py-4 flex flex-col gap-2.5">
            {rest.map((entry) => (
              <RankedRow
                key={entry.id}
                entry={entry}
                isCurrentUser={entry.id === currentUserId}
              />
            ))}

            {showPinnedCurrentUser && currentUserEntry && (
              <div className="pt-2 mt-1 border-t border-white/10">
                <RankedRow entry={currentUserEntry} isCurrentUser={true} />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
