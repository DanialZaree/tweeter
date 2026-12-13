import { auth } from '@/app/auth';
import { getLeaderboard } from '@/app/lib/gamification';
import HomeLeaderboardClient from './HomeLeaderboardClient';

export function HomeLeaderboardSkeleton() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="h-7 w-36 rounded-lg bg-white/10 animate-pulse" />
        <div className="h-8 w-24 rounded-full bg-white/10 animate-pulse" />
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-44 rounded-2xl bg-card border border-white/10 animate-pulse"
          />
        ))}
      </div>
      <div className="bg-card border border-white/10 rounded-2xl divide-y divide-white/5 overflow-hidden">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-14 px-4 flex items-center gap-3 animate-pulse">
            <div className="w-6 h-4 rounded bg-white/10" />
            <div className="w-9 h-9 rounded-full bg-white/10" />
            <div className="flex-1 space-y-1.5">
              <div className="w-28 h-3.5 rounded bg-white/10" />
              <div className="w-20 h-3 rounded bg-white/5" />
            </div>
            <div className="w-14 h-4 rounded bg-white/10" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function HomeLeaderboard() {
  const session = await auth();
  const data = await getLeaderboard(10, session?.user?.id);

  return <HomeLeaderboardClient data={data} currentUserId={session?.user?.id} />;
}
