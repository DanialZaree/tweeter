'use client';

import { RefObject } from 'react';
import Avatar from '@/app/components/ui/Avatar';
import BannerMesh from '@/app/components/ui/BannerMesh';
import { Camera, X, Loader2 } from 'lucide-react';

interface ProfileImageSectionProps {
  name: string;
  userName?: string;
  avatar: string;
  coverImage: string;
  bgGradient: string;
  isUploadingAvatar: boolean;
  isUploadingCover: boolean;
  setIsUploadingAvatar: (val: boolean) => void;
  setIsUploadingCover: (val: boolean) => void;
  setAvatar: (val: string) => void;
  setCoverImage: (val: string) => void;
  avatarInputRef: RefObject<HTMLInputElement | null>;
  coverInputRef: RefObject<HTMLInputElement | null>;
  triggerAvatarUpload: (openCloudinary?: () => void) => void;
  triggerCoverUpload: (openCloudinary?: () => void) => void;
  handleFileUpload: (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void,
    isAvatar?: boolean,
  ) => void;
}

export default function ProfileImageSection({
  name,
  userName,
  avatar,
  coverImage,
  bgGradient,
  isUploadingAvatar,
  isUploadingCover,
  setAvatar,
  setCoverImage,
  avatarInputRef,
  coverInputRef,
  triggerAvatarUpload,
  triggerCoverUpload,
  handleFileUpload,
}: ProfileImageSectionProps) {
  return (
    <div className="relative border border-white/10 rounded-2xl overflow-hidden bg-card/60">
      {/* Banner preview */}
      <div
        className="relative w-full h-36 sm:h-44 bg-cover bg-center group"
        style={coverImage ? { backgroundImage: `url(${coverImage})` } : {}}
      >
        {!coverImage && <BannerMesh seed={name || bgGradient} />}

        <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-black/15 group-hover:bg-black/30 transition-colors">
          <input
            type="file"
            ref={coverInputRef}
            accept="image/*"
            onChange={(e) => handleFileUpload(e, setCoverImage, false)}
            className="hidden"
          />
          <button
            type="button"
            disabled={isUploadingCover}
            onClick={() => triggerCoverUpload()}
            className="flex items-center gap-2 bg-black/65 hover:bg-black/85 backdrop-blur-md disabled:opacity-75 px-3.5 py-2 rounded-full border border-white/15 font-semibold text-white text-xs sm:text-sm transition-colors cursor-pointer"
          >
            {isUploadingCover ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Camera className="w-4 h-4" />
            )}
            <span>
              {isUploadingCover
                ? 'Uploading...'
                : coverImage
                  ? 'Change Cover'
                  : 'Upload Cover'}
            </span>
          </button>
          {coverImage && !isUploadingCover && (
            <button
              type="button"
              onClick={() => setCoverImage('')}
              className="bg-black/65 hover:bg-rose-600/90 backdrop-blur-md p-2 rounded-full border border-white/15 text-white transition-colors cursor-pointer"
              title="Remove Cover Image"
              aria-label="Remove Cover Image"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Avatar + live identity preview */}
      <div className="flex items-end gap-4 px-4 pb-4">
        <div className="-mt-11 sm:-mt-12 relative shrink-0">
          <div className="rounded-full w-22 sm:w-26 h-22 sm:h-26 overflow-hidden border-4 border-background shadow-lg relative">
            <Avatar name={name || 'User'} image={avatar} size={104} />
            {isUploadingAvatar && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/55 backdrop-blur-[1px]">
                <Loader2 className="w-6 h-6 animate-spin text-sky-400" />
              </div>
            )}
          </div>

          <input
            type="file"
            ref={avatarInputRef}
            accept="image/*"
            onChange={(e) => handleFileUpload(e, setAvatar, true)}
            className="hidden"
          />

          {/* Bottom-right camera button (doesn't cover avatar initial) */}
          <button
            type="button"
            disabled={isUploadingAvatar}
            onClick={() => triggerAvatarUpload()}
            className="absolute -bottom-0.5 -right-0.5 flex items-center justify-center w-8 h-8 rounded-full bg-card hover:bg-surface-hover border-2 border-background text-white shadow-md transition-colors cursor-pointer disabled:opacity-60"
            title="Upload Avatar Image"
            aria-label="Upload Avatar Image"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>

          {avatar && !isUploadingAvatar && (
            <button
              type="button"
              onClick={() => setAvatar('')}
              className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-black/80 hover:bg-rose-600 border border-white/15 text-white shadow-md transition-colors cursor-pointer"
              title="Remove Avatar Image"
              aria-label="Remove Avatar Image"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-col min-w-0 pb-1">
          <span className="font-bold text-base sm:text-lg text-white truncate leading-tight">
            {name?.trim() || 'Your Name'}
          </span>
          <span className="text-xs sm:text-sm text-text-muted truncate">
            @{userName?.trim() || 'username'}
          </span>
        </div>
      </div>
    </div>
  );
}
