'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Check, Lock } from 'lucide-react';
import { TIERS, getTier, getXPForLevel, type Tier } from '@/app/lib/tiers';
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
  const userTier = currentLevel !== undefined ? getTier(currentLevel) : TIERS[0];
  const [selectedTier, setSelectedTier] = useState<Tier>(userTier);

  useEffect(() => {
    if (isOpen) {
      setSelectedTier(currentLevel !== undefined ? getTier(currentLevel) : TIERS[0]);
    }
  }, [isOpen, currentLevel]);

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

  const SelectedIcon =
    TIER_ICON_COMPONENTS[selectedTier.iconType] || TIER_ICON_COMPONENTS['chess-queen'];
  const selectedMinXP = getXPForLevel(selectedTier.minLevel);
  const selectedLevelRange =
    selectedTier.minLevel === selectedTier.maxLevel
      ? `Lvl ${selectedTier.minLevel}`
      : `Lvl ${selectedTier.minLevel}–${selectedTier.maxLevel}`;

  const isSelectedCurrent =
    currentLevel !== undefined &&
    currentLevel >= selectedTier.minLevel &&
    currentLevel <= selectedTier.maxLevel;
  const isSelectedUnlocked = currentLevel !== undefined && currentLevel >= selectedTier.minLevel;
  const xpNeeded =
    currentXP !== undefined ? Math.max(0, selectedMinXP - currentXP) : selectedMinXP;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tier-roadmap-title"
            className="w-full max-w-lg rounded-2xl bg-[#0d1117] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
              <div className="flex items-baseline gap-2.5">
                <h3 id="tier-roadmap-title" className="text-[15px] font-bold text-white tracking-tight">
                  Rank Tiers
                </h3>
                {currentLevel !== undefined && (
                  <span className="text-xs text-text-muted tabular-nums">
                    Lvl {currentLevel}
                    {currentXP !== undefined ? ` · ${currentXP.toLocaleString()} XP` : ''}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-1.5 -mr-1.5 rounded-full text-text-muted hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Tier Inspector */}
            <div className="relative px-5 py-4 border-b border-white/[0.08] bg-white/[0.015]">
              <div
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-1 transition-colors duration-200"
                style={{ backgroundColor: selectedTier.color }}
              />
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200"
                    style={{ backgroundColor: `${selectedTier.color}18` }}
                  >
                    <SelectedIcon
                      className="w-6 h-6 transition-colors duration-200"
                      style={{ color: selectedTier.color }}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-base font-bold tracking-tight transition-colors duration-200"
                        style={{ color: selectedTier.color }}
                      >
                        {selectedTier.name}
                      </span>
                      <span className="text-xs text-text-muted tabular-nums">
                        {selectedLevelRange}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted mt-0.5 tabular-nums">
                      {currentLevel === undefined ? (
                        <>Requires {selectedMinXP.toLocaleString()} XP</>
                      ) : isSelectedCurrent ? (
                        <span className="text-white/80">Your current rank</span>
                      ) : isSelectedUnlocked ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400">
                          <Check className="w-3 h-3" />
                          Unlocked at {selectedMinXP.toLocaleString()} XP
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <Lock className="w-3 h-3 text-text-subtle" />
                          {xpNeeded.toLocaleString()} XP away ({selectedMinXP.toLocaleString()} XP
                          total)
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-white tabular-nums">
                    {selectedMinXP.toLocaleString()}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-text-subtle font-semibold">
                    Min XP
                  </div>
                </div>
              </div>
            </div>

            {/* Compact 2x5 / 5x2 Tier Grid — all 10 tiers visible without scrolling */}
            <div className="p-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
              {TIERS.map((tier) => {
                const Icon =
                  TIER_ICON_COMPONENTS[tier.iconType] || TIER_ICON_COMPONENTS['chess-queen'];
                const isSelected = selectedTier.name === tier.name;
                const isCurrent =
                  currentLevel !== undefined &&
                  currentLevel >= tier.minLevel &&
                  currentLevel <= tier.maxLevel;
                const isUnlocked = currentLevel !== undefined && currentLevel >= tier.minLevel;

                return (
                  <button
                    key={tier.name}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={`group relative flex sm:flex-col items-center sm:justify-center gap-2.5 sm:gap-1.5 px-2.5 py-2 sm:py-3 rounded-xl border text-left sm:text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white/[0.06]'
                        : 'bg-transparent border-white/[0.06] hover:bg-white/[0.03] hover:border-white/15'
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: `${tier.color}88`,
                          }
                        : undefined
                    }
                  >
                    {isCurrent && (
                      <span
                        className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: tier.color }}
                        title="Current rank"
                      />
                    )}
                    <Icon
                      className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${
                        !isUnlocked && currentLevel !== undefined ? 'opacity-65' : ''
                      }`}
                      style={{ color: tier.color }}
                    />
                    <div className="min-w-0">
                      <div
                        className="text-xs font-semibold truncate leading-tight"
                        style={{ color: isSelected || isCurrent ? tier.color : '#e2e8f0' }}
                      >
                        {tier.name}
                      </div>
                      <div className="text-[10px] text-text-subtle tabular-nums mt-0.5">
                        {tier.minLevel === tier.maxLevel
                          ? `L${tier.minLevel}`
                          : `L${tier.minLevel}–${tier.maxLevel}`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quiet XP Rules Footer */}
            <div className="px-5 py-3 border-t border-white/[0.08] bg-black/30 flex flex-wrap items-center justify-between gap-2 text-[11px] text-text-muted">
              <span>
                Post <strong className="text-white/85 font-semibold">+10 XP</strong>
                <span className="mx-2 text-white/20">·</span>
                Like received <strong className="text-white/85 font-semibold">+5 XP</strong>
              </span>
              <span className="text-text-subtle tabular-nums">Max Level 45</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
