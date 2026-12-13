'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Sparkles, MessageSquarePlus, Heart } from 'lucide-react';
import { TIERS, getXPForLevel } from '@/app/lib/tiers';
import { TIER_ICON_COMPONENTS } from '../TierIcons';

interface TierRoadmapModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLevel?: number;
  currentXP?: number;
}

export default function TierRoadmapModal({
  isOpen,
  onClose,
  currentLevel,
  currentXP,
}: TierRoadmapModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tier-roadmap-title"
            className="w-full max-w-md max-h-[85vh] flex flex-col rounded-2xl bg-card border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h3 id="tier-roadmap-title" className="text-base font-bold text-white">
                  Tiers & XP Roadmap
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 rounded-full text-text-muted hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* How XP Works */}
            <div className="px-4 sm:px-5 py-3 bg-white/[0.02] border-b border-white/10 shrink-0">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2">
                  <MessageSquarePlus className="w-4 h-4 text-sky-400 shrink-0" />
                  <div className="flex flex-col leading-tight">
                    <span className="text-xs font-bold text-white">+10 XP</span>
                    <span className="text-[11px] text-text-muted">Per post</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2">
                  <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                  <div className="flex flex-col leading-tight">
                    <span className="text-xs font-bold text-white">+5 XP</span>
                    <span className="text-[11px] text-text-muted">Per like received</span>
                  </div>
                </div>
              </div>
              {currentLevel !== undefined && (
                <p className="text-[11px] text-text-muted mt-2 text-center">
                  Your progress:{' '}
                  <span className="text-white font-semibold">Level {currentLevel}</span>
                  {currentXP !== undefined && (
                    <>
                      {' '}
                      &middot; <span className="text-white font-semibold">{currentXP} XP</span>
                    </>
                  )}
                </p>
              )}
            </div>

            {/* Tiers List */}
            <div className="overflow-y-auto p-3 sm:p-4 flex flex-col gap-2">
              {TIERS.map((tier) => {
                const Icon =
                  TIER_ICON_COMPONENTS[tier.iconType] || TIER_ICON_COMPONENTS['chess-queen'];
                const isCurrent =
                  currentLevel !== undefined &&
                  currentLevel >= tier.minLevel &&
                  currentLevel <= tier.maxLevel;
                const isUnlocked = currentLevel !== undefined && currentLevel >= tier.minLevel;
                const minXP = getXPForLevel(tier.minLevel);
                const levelRange =
                  tier.minLevel === tier.maxLevel
                    ? `Level ${tier.minLevel}`
                    : `Levels ${tier.minLevel}–${tier.maxLevel}`;

                return (
                  <div
                    key={tier.name}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border transition-colors ${
                      isCurrent
                        ? 'bg-white/[0.06]'
                        : 'bg-white/[0.02] border-white/5'
                    }`}
                    style={
                      isCurrent
                        ? {
                            borderColor: `${tier.color}66`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${tier.color}18` }}
                      >
                        <Icon className="w-4.5 h-4.5" style={{ color: tier.color }} />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-sm font-bold tracking-tight truncate"
                            style={{ color: tier.color }}
                          >
                            {tier.name}
                          </span>
                          {isCurrent && (
                            <span
                              className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md"
                              style={{
                                backgroundColor: `${tier.color}22`,
                                color: tier.color,
                              }}
                            >
                              Current
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-text-muted">{levelRange}</span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span
                        className={`text-xs font-semibold ${
                          isUnlocked ? 'text-white' : 'text-text-muted'
                        }`}
                      >
                        {minXP.toLocaleString()} XP
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
