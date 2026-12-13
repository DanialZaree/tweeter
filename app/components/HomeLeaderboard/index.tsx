import { auth } from '@/app/auth';
import { getLeaderboard } from '@/app/lib/gamification';
import HomeLeaderboardClient from './HomeLeaderboardClient';

export function HomeLeaderboardSkeleton() {
  return (
    <section className="flex flex-col gap-3">
      <div className="rounded-3xl bg-[#0d1117] border border-white/10 overflow-hidden">
        <div className="px-4 pt-4">
          <div className="flex items-center justify-between mb-6">
            <div className="h-5 w-28 rounded bg-white/10 animate-pulse" />
            <div className="h-7 w-24 rounded-full bg-white/10 animate-pulse" />
          </div>
          <div className="flex items-end justify-center gap-3 max-w-md mx-auto">
            <div className="flex-1 h-24 rounded-t-2xl bg-white/10 animate-pulse" />
            <div className="flex-1 h-32 rounded-t-2xl bg-white/15 animate-pulse" />
            <div className="flex-1 h-20 rounded-t-2xl bg-white/10 animate-pulse" />
          </div>
        </div>
        <div className="bg-[#090c11] border-t border-white/10 px-4 py-4 flex flex-col gap-2.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-14 rounded-2xl bg-white/[0.04] animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function HomeLeaderboard() {
  const session = await auth();
  const data = await getLeaderboard(10, session?.user?.id);

  return <HomeLeaderboardClient data={data} currentUserId={session?.user?.id} />;
}
