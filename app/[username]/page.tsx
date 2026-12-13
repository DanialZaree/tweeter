import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import prisma from '../lib/prisma';
import { auth } from '../auth';
import { getInfiniteTweets } from '../lib/actions/tweet';
import { getUser } from '@/app/lib/actions/actionUser';
import InfiniteTweetList from '../components/InfiniteTweetList';
import { getGradientFromName } from '../lib/avatar';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { Tabs } from '@base-ui/react/tabs';
import Follow from '@/app/components/Follow';
import CoverImage from '../components/ui/CoverImage';
import BannerMesh from '../components/ui/BannerMesh';
import ProfileMetaRow from '../components/ui/ProfileMetaRow';
import FollowStats from '../components/FollowStats';
import ProfileStatusCard from '../components/ProfileStatusCard';
import ProfileAvatarWithTier from '../components/ProfileAvatarWithTier';
import { getUserGamification } from '../lib/gamification';
import { redirect } from 'next/navigation';
import VerifiedBadge, { isDanial } from '../components/ui/VerifiedBadge';

type UserProfileProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: UserProfileProps): Promise<Metadata> {
  const { username } = await params;

  if (!username || !/^[a-zA-Z0-9_]{1,30}$/.test(username)) {
    notFound();
  }

  const user = await getUser({ userName: username });

  if (!user) {
    notFound();
  }

  const displayName = user.name || user.userName || 'User';
  const handle = user.userName || username;
  const title = `${displayName} (@${handle})`;
  const description = user.bio
    ? `${user.bio}`
    : `Check out @${handle}'s profile and posts on Boblo.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${handle}`,
    },
    openGraph: {
      type: 'profile',
      title: `${title} on Boblo`,
      description,
      url: `/${handle}`,
      images: user.avatar ? [{ url: user.avatar, alt: `${displayName}'s avatar` }] : [],
    },
    twitter: {
      card: 'summary',
      title: `${title} on Boblo`,
      description,
      images: user.avatar ? [user.avatar] : [],
    },
  };
}

const tabClassName =
  'flex h-[calc(2rem+1px)] items-center justify-center bg-transparent px-2 py-0 font-inherit text-sm font-normal leading-5 break-keep cursor-pointer whitespace-nowrap text-neutral-600 outline-none select-none hover:text-neutral-950 data-active:text-neutral-950 dark:text-neutral-300 dark:hover:text-white dark:data-active:text-white';

const panelClassName =
  'col-start-1 row-start-1 flex w-full items-center justify-center  p-4 text-center text-sm text-neutral-950 outline-none  dark:text-white [&[hidden]]:hidden';

export default async function UserProfilePage({ params }: UserProfileProps) {
  const { username } = await params;

  if (!username || !/^[a-zA-Z0-9_]{1,30}$/.test(username)) {
    notFound();
  }

  const user = await getUser({ userName: username });

  if (!user) {
    notFound();
  }

  const session = await auth();
  const currentUserId = session?.user?.id;
  const currentUserName = session?.user?.userName;

  if (currentUserId && user.id === currentUserId) {
    redirect('/profile');
  }

  const bgGradient = getGradientFromName(user?.userName);

  const targetUserId = user.id;

  const initialTweetsData = await getInfiniteTweets({
    limit: 10,
    feedType: 'user',
    targetUserId,
  });
  const initialRepliesData = await getInfiniteTweets({
    limit: 10,
    feedType: 'replies',
    targetUserId,
  });
  const initialRetweetsData = await getInfiniteTweets({
    limit: 10,
    feedType: 'retweets',
    targetUserId,
  });

  const gamification = await getUserGamification(targetUserId, {
    xp: user.xp,
    level: user.level,
    tweetsCount: user._count?.tweets,
  });
  const userTier = gamification.tier;

  const existingFollow = await prisma.follower.findFirst({
    where: {
      userId: user?.id,
      followerId: currentUserId,
    },
  });
  const isCurrentlyFollowing = !!existingFollow;

  return (
    <div className="bg-black w-full min-h-screen text-white">
      <div className="mx-auto border-white/10 sm:border-x w-full max-w-2xl min-h-screen">
        {/* Top nav */}
        <div className="top-0 z-20 sticky flex items-center gap-4 sm:gap-6 bg-black/80 backdrop-blur-md px-3 sm:px-4 py-3 border-white/10 border-b">
          <Link
            href="/"
            aria-label="Back to home"
            className="hover:bg-white/10 p-2 rounded-full transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <div className="flex items-center gap-1.5 min-w-0">
              <p className="font-bold sm:text-[17px] text-base truncate leading-tight">
                {user?.name ?? 'Profile'}
              </p>
              {isDanial(user?.userName) && <VerifiedBadge className="size-[1.05em]" />}
            </div>
            <p className="text-white/50 sm:text-[13px] text-xs">
              {user?._count?.tweets ?? 0} posts
            </p>
          </div>
        </div>

        {/* Banner */}
        <div className="relative w-full h-36 sm:h-48 bg-cover bg-center">
          {user?.coverImage ? (
            <CoverImage src={user.coverImage} alt="Cover Image" />
          ) : (
            <BannerMesh seed={user?.name || user?.userName} />
          )}

          {/* Avatar wrapper */}
          <div className="-bottom-10 sm:-bottom-12 left-4 sm:left-4 z-10 absolute">
            <div className="z-0 absolute -inset-2 sm:-inset-2.5 bg-black rounded-full" />
            <ProfileAvatarWithTier
              name={user?.name}
              image={user?.avatar}
              tierColor={userTier.color}
            />
          </div>
        </div>

        {/* Edit / Follow row */}
        <div className="flex justify-end items-center gap-2 px-3 sm:px-4 pt-3 pb-0">
          <Follow
            userId={user?.id ?? ''}
            userName={user?.userName ?? ''}
            isCurrentlyFollowing={isCurrentlyFollowing}
          />
        </div>

        {/* Profile info */}
        <div className="px-3 sm:px-4 pt-5 sm:pt-6 pb-4">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold sm:text-[20px] text-lg leading-tight">
              {user?.name ?? 'Jane Doe'}
            </span>
            {isDanial(user?.userName) && <VerifiedBadge className="size-[1.15em]" />}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 mt-0.5">
            <div className="flex flex-wrap items-center gap-1.5 text-white/50 sm:text-[14px] text-xs">
              <span>@{user?.userName ?? 'janedoe'}</span>
              {user?.job && (
                <span className="inline-flex items-center px-2 py-0.5 border border-text-subtle rounded-lg text-xs leading-tight">
                  {user.job}
                </span>
              )}
            </div>

            <FollowStats
              userId={user.id}
              followersCount={user?._count?.followers ?? 0}
              followingCount={user?._count?.following ?? 0}
            />
          </div>

          <p className="mt-3 text-white/90 sm:text-[15px] text-sm leading-relaxed">
            {user?.bio ?? 'User too busy to write a bio :('}
          </p>

          <ProfileMetaRow
            location={user?.location}
            website={user?.website}
            birthDate={user?.birthDate}
            createdAt={user?.createdAt}
          />

          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-white/50 sm:text-[13px] text-xs">
            <span suppressHydrationWarning className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Joined{' '}
              {new Date(user?.createdAt ?? new Date()).toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>

          <div className="mt-4">
            <ProfileStatusCard
              level={gamification.level}
              totalXP={gamification.totalXP}
              tweetsCount={gamification.tweetsCount}
              likesCount={gamification.likesCount}
              rank={gamification.rank}
              tier={gamification.tier}
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs.Root className="w-full" defaultValue="tweets">
          <Tabs.List className="z-1 relative flex gap-1 mx-auto -mb-4 p-1 border-3 border-border rounded-3xl w-full sm:w-fit max-w-xs">
            <Tabs.Tab className={`${tabClassName} flex-1`} value="tweets">
              Posts
            </Tabs.Tab>
            <Tabs.Tab className={`${tabClassName} flex-1`} value="replies">
              Replies
            </Tabs.Tab>
            <Tabs.Tab className={`${tabClassName} flex-1`} value="retweets">
              Retweets
            </Tabs.Tab>
            <Tabs.Indicator className="absolute top-1 bottom-1 left-0 -z-1 bg-surface/60 border-2 border-border rounded-2xl w-(--active-tab-width) translate-x-(--active-tab-left) transition-[translate,width] duration-150 ease-in-out" />
          </Tabs.List>
          <div className="grid grid-cols-1 w-full min-h-32">
            <Tabs.Panel className={panelClassName} value="tweets">
              <InfiniteTweetList
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                feedType="user"
                targetUserId={targetUserId}
                initialTweets={initialTweetsData.tweets}
                initialCursor={initialTweetsData.nextCursor}
                emptyMessage={<p>No Tweets :/</p>}
              />
            </Tabs.Panel>
            <Tabs.Panel className={panelClassName} value="replies">
              <InfiniteTweetList
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                feedType="replies"
                targetUserId={targetUserId}
                initialTweets={initialRepliesData.tweets}
                initialCursor={initialRepliesData.nextCursor}
                emptyMessage={<p>No Replies :/</p>}
              />
            </Tabs.Panel>
            <Tabs.Panel className={panelClassName} value="retweets">
              <InfiniteTweetList
                currentUserId={currentUserId}
                currentUserName={currentUserName}
                feedType="retweets"
                targetUserId={targetUserId}
                initialTweets={initialRetweetsData.tweets}
                initialCursor={initialRetweetsData.nextCursor}
                emptyMessage={<p>No Retweets (:</p>}
              />
            </Tabs.Panel>
          </div>
        </Tabs.Root>
      </div>
    </div>
  );
}
