'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SignOutBtn from '../SignOutBtn';

interface EditProfileHeaderProps {
  isSubmitting: boolean;
  isUploading: boolean;
}

export default function EditProfileHeader({}: EditProfileHeaderProps) {
  return (
    <div className="top-0 z-20 sticky flex items-center justify-between gap-3 bg-black/85 backdrop-blur-md px-3 sm:px-4 py-3 border-white/10 border-b">
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <Link
          href="/profile"
          aria-label="Back to profile"
          className="hover:bg-white/10 p-2 rounded-full transition-colors shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="font-bold text-lg sm:text-xl truncate">Edit profile</h1>
      </div>

      <SignOutBtn />
    </div>
  );
}
