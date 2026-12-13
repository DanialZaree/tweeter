'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Trophy, Crown, Sparkles } from 'lucide-react';
import type { LeaderboardData, LeaderboardEntry } from '@/app/lib/gamification';
import { TIER_ICON_COMPONENTS } from '../TierIcons';
import Avatar from '../ui/Avatar';
import VerifiedBadge, { isDanial } from '../ui/VerifiedBadge';
import TierRoadmapModal from '../TierRoadmapModal';

const PODIUM_STYLES: Record<number, { ring: string; badgeBg: string; badgeText: string }> = {
  1: {
    ring: 'border-amber-400/35 bg-gradient-to-b from-amber-500/[0.09] via-card to-card',
    badgeBg: 'bg-amber-400/15 border-amber-400/35',
    badgeText: 'text-amber-300',
  },
  2: {
    ring: 'border-slate-300/20 bg-gradient-to-b from-slate-300/[0.06] via-card to-card',
    badgeBg: 'bg-slate-300/15 border-slate-300/30',
    badgeText: 'text-slate-200',
  },
  3: {
    ring: 'border-amber-700/30 bg-gradient-to-b from-amber-700/[0.07] via-card to-card',
    badgeBg: 'bg-amber-700/20 border-amber-600/35',
    badgeText: 'text-amber-400',
  },
};

function PodiumCard({
  entry,
  isCurrentUser,
}: {
  entry: LeaderboardEntry;
  isCurrentUser: boolean;
}) {
  const TierIcon =
    TIER_ICON_COMPONENTS[entry.tier.iconType] || TIER_ICON_COMPONENTS['chess-queen'];
  const style = PODIUM_STYLES[entry.rank] || PODIUM_STYLES[3];
  const isFirst = entry.rank === 1;

  return (
    <Link
      href={`/${encodeURIComponent(entry.userName)}`}
      className={`group relative flex flex-col items-center text-center rounded-2xl border p-3 sm:p-4 transition-all hover:border-white/25 hover:-translate-y-0.5 ${style.ring} ${
        isFirst ? 'sm:-mt-2 pb-4 sm:pb-5' : 'mt-2 sm:mt-3'
      }`}
    >
      <div
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold mb-2.5 ${style.badgeBg} ${style.badgeText}`}
      >
        {isFirst && <Crown className="w-3 h-3" />}
        <span>#{entry.rank}</span>
      </div>

      <div
        className={`rounded-full outline-2 outline-offset-[3px] overflow-hidden shrink-0 ${
          isFirst ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-11 h-11 sm:w-13 sm:h-13'
        }`}
        style={{ outlineColor: entry.tier.color }}
      >
        <Avatar
          name={entry.name || entry.userName}
          image={entry.avatar}
          size={64}
          className="w-full h-full"
        />
      </div>

      <div className="mt-2.5 flex items-center justify-center gap-1 max-w-full">
        <span className="font-bold text-xs sm:text-sm text-white truncate">
          {entry.name || entry.userName}
        </span>
        {isDanial(entry.userName) && <VerifiedBadge className="size-3.5" />}
      </div>

      <span className="text-[11px] text-text-muted truncate max-w-full">@{entry.userName}</span>

      <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/5">
        <TierIcon className="w-3 h-3 shrink-0" style={{ color: entry.tier.color }} />
        <span className="text-[10px] sm:text-[11px] font-semibold" style={{ color: entry.tier.color }}>
          {entry.tier.name}
        </span>
      </div>

      <div className="mt-1.5 text-[11px] sm:text-xs font-bold text-white/90">
        {entry.xp.toLocaleString()} <span className="text-text-muted font-medium">XP</span>
      </div>
      <div className="text-[10px] text-text-subtle">Lvl {entry.level}</div>

      {isCurrentUser && (
        <span className="mt-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
          You
        </span>
      )}
    </Link>
  );
}

function LeaderboardRow({
  entry,
  isCurrentUser,
}: {
  entry: LeaderboardEntry;
  isCurrentUser: boolean;
}) {
  const TierIcon =
    TIER_ICON_COMPONENTS[entry.tier.iconType] || TIER_ICON_COMPONENTS['chess-queen'];

  return (
    <Link
      href={`/${encodeURIComponent(entry.userName)}`}
      className={`flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 transition-colors hover:bg-white/[0.04] ${
        isCurrentUser ? 'bg-sky-500/[0.07]' : ''
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-7 text-center text-xs sm:text-sm font-bold text-text-muted shrink-0">
          #{entry.rank}
        </span>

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
            <span className="font-semibold text-sm text-white truncate">
              {entry.name || entry.userName}
            </span>
            {isDanial(entry.userName) && <VerifiedBadge className="size-3.5" />}
            {isCurrentUser && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 shrink-0">
                You
              </span>
            )}
          </div>
          <span className="text-xs text-text-muted truncate">@{entry.userName}</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <div
          className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-white/5"
          style={{ backgroundColor: `${entry.tier.color}14` }}
        >
          <TierIcon className="w-3.5 h-3.5" style={{ color: entry.tier.color }} />
          <span className="text-xs font-semibold" style={{ color: entry.tier.color }}>
            {entry.tier.name}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:hidden" title={entry.tier.name}>
          <TierIcon className="w-4 h-4" style={{ color: entry.tier.color }} />
        </div>

        <div className="text-right min-w-16">
          <div className="text-xs sm:text-sm font-bold text-white">
            {entry.xp.toLocaleString()} XP
          </div>
          <div className="text-[11px] text-text-muted">Lvl {entry.level}</div>
        </div>
      </div>
    </Link>
  );
}

export default function HomeLeaderboardClient({
  data,
  currentUserId,
}: {
  data: LeaderboardData;
  currentUserId?: string;
}) {
  const [showRoadmap, setShowRoadmap] = useState(false);

  const { entries, currentUserEntry } = data;
  const topThree = entries.slice(0, 3);
  const rest = entries.slice(3);
  const podiumOrdered =
    topThree.length === 3 ? [topThree[1], topThree[0], topThree[2]] : topThree;

  const showPinnedCurrentUser =
    !!currentUserEntry && !entries.some((e) => e.id === currentUserEntry.id);

  return (
    <section id="leaderboard" className="flex flex-col gap-4 scroll-mt-20">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          <h2 className="text-xl font-semibold text-white">Leaderboard</h2>
        </div>

        <button
          type="button"
          onClick={() => setShowRoadmap(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/90 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Tiers &amp; XP
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="bg-card border border-white/10 rounded-2xl p-6 text-center text-sm text-text-muted">
          No ranked creators yet. Publish posts and earn likes to climb the leaderboard!
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {/* Top 3 Podium */}
          <div
            className={`grid gap-2 sm:gap-3 items-end ${
              podiumOrdered.length === 3
                ? 'grid-cols-3'
                : podiumOrdered.length === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-1 max-w-xs mx-auto w-full'
            }`}
          >
            {podiumOrdered.map((entry) => (
              <PodiumCard
                key={entry.id}
                entry={entry}
                isCurrentUser={entry.id === currentUserId}
              />
            ))}
          </div>

          {/* Ranks #4 - #10 */}
          {rest.length > 0 && (
            <div className="bg-card border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/5">
              {rest.map((entry) => (
                <LeaderboardRow
                  key={entry.id}
                  entry={entry}
                  isCurrentUser={entry.id === currentUserId}
                />
              ))}
            </div>
          )}

          {/* Pinned Current User Rank if outside Top 10 */}
          {showPinnedCurrentUser && currentUserEntry && (
            <div className="bg-card border border-sky-500/25 rounded-2xl overflow-hidden">
              <div className="px-3.5 sm:px-4 py-1.5 bg-sky-500/10 border-b border-sky-500/15 text-[11px] font-semibold text-sky-300">
                Your Current Standing
              </div>
              <LeaderboardRow entry={currentUserEntry} isCurrentUser={true} />
            </div>
          )}
        </div>
      )}

      <TierRoadmapModal
        isOpen={showRoadmap}
        onClose={() => setShowRoadmap(false)}
        currentLevel={currentUserEntry?.level}
        currentXP={currentUserEntry?.xp}
      />
    </section>
  );
}
