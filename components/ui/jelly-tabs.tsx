'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, Compass, MessageCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'explore', label: 'Explore', icon: Compass, href: '/explore' },
  { id: 'chat', label: 'Chat', icon: MessageCircle, href: '/chat' },
  { id: 'profile', label: 'Profile', icon: User, href: '/profile' },
];

function getTabFromPathname(pathname: string | null): string | null {
  if (!pathname) return null;
  if (pathname === '/') return 'home';
  if (pathname === '/explore' || pathname.startsWith('/explore/')) return 'explore';
  if (pathname === '/chat' || pathname.startsWith('/chat/')) return 'chat';
  if (pathname === '/profile' || pathname.startsWith('/profile/')) return 'profile';
  return null;
}

export function JellyTabs() {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState<string | null>(() => getTabFromPathname(pathname));

  useEffect(() => {
    setActiveTab(getTabFromPathname(pathname));
  }, [pathname]);

  if (
    (pathname?.startsWith('/chat/') && pathname !== '/chat') ||
    pathname === '/auth' ||
    pathname?.startsWith('/auth/')
  ) {
    return null;
  }

  return (
    <>
      {/* Mobile / Tablet Bottom Dock */}
      <nav
        aria-label="Primary navigation"
        className="lg:hidden bottom-3 left-1/2 z-50 fixed -translate-x-1/2"
      >
        <div className="relative flex items-center gap-2 bg-surface/60 shadow-sm backdrop-blur-md p-1 rounded-full">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex flex-col justify-center items-center py-1 rounded-full w-20 transition-colors duration-300',
                  isActive
                    ? 'text-white dark:text-neutral-950'
                    : 'text-muted-foreground hover:text-foreground',
                )}
                style={{
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="jelly-active-pill-mobile"
                    className="absolute inset-0 bg-white shadow-sm rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  />
                )}
                <span className="z-10 relative flex flex-col items-center gap-1">
                  <Icon size={24} strokeWidth={2} />
                  <span className="font-semibold text-xs leading-none tracking-wide">
                    {tab.label}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop Floating Left Rail */}
      <nav
        aria-label="Desktop navigation"
        className="hidden lg:block fixed left-5 xl:left-8 top-1/2 -translate-y-1/2 z-50"
      >
        <div className="relative flex flex-col gap-1.5 bg-surface/60 shadow-sm backdrop-blur-md p-1.5 rounded-3xl">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative flex flex-col xl:flex-row items-center justify-center xl:justify-start gap-1 xl:gap-3.5 w-20 xl:w-44 py-2 xl:py-3 xl:px-4 rounded-2xl xl:rounded-full transition-colors duration-300 select-none',
                  isActive
                    ? 'text-white dark:text-neutral-950'
                    : 'text-muted-foreground hover:text-foreground',
                )}
                style={{
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="jelly-active-pill-desktop"
                    className="absolute inset-0 bg-white shadow-sm rounded-2xl xl:rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  />
                )}
                <span className="z-10 relative flex flex-col xl:flex-row items-center gap-1 xl:gap-3.5">
                  <Icon size={24} strokeWidth={2} />
                  <span className="font-semibold text-xs xl:text-[15px] leading-none tracking-wide">
                    {tab.label}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
