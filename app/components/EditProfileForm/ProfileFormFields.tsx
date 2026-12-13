'use client';

import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { Field } from '@base-ui/react/field';

interface ProfileFormFieldsProps {
  isSubmitting: boolean;
  isUploading: boolean;
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  nameLength?: number;
  bioLength?: number;
  jobLength?: number;
}

export default function ProfileFormFields({
  isSubmitting,
  isUploading,
  register,
  errors,
  nameLength = 0,
  bioLength = 0,
  jobLength = 0,
}: ProfileFormFieldsProps) {
  return (
    <>
      <Field.Root className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Field.Label className="block font-medium text-white/75 text-xs sm:text-sm">
            Name <span className="text-rose-400">*</span>
          </Field.Label>
          <span
            className={`text-[11px] ${nameLength > 30 ? 'text-rose-400' : 'text-text-subtle'}`}
          >
            {nameLength}/30
          </span>
        </div>
        <Field.Control
          {...register('name')}
          name="name"
          maxLength={30}
          placeholder="Your display name"
          className={`w-full bg-card/80 px-3.5 py-2.5 border ${
            errors.name ? 'border-rose-500' : 'border-white/10 focus:border-primary'
          } rounded-xl text-sm text-white placeholder:text-text-subtle focus:outline-none transition-colors`}
        />
        {errors.name && (
          <p className="text-rose-400 text-xs">{errors.name.message as string}</p>
        )}
      </Field.Root>

      <Field.Root className="flex flex-col gap-1.5">
        <Field.Label className="block font-medium text-white/75 text-xs sm:text-sm">
          Username <span className="text-rose-400">*</span>
        </Field.Label>
        <div className="relative">
          <span className="top-2.5 left-3.5 absolute text-text-muted text-sm">@</span>
          <Field.Control
            {...register('userName')}
            name="userName"
            maxLength={20}
            placeholder="username"
            className={`w-full bg-card/80 pr-3.5 pl-8 py-2.5 border ${
              errors.userName ? 'border-rose-500' : 'border-white/10 focus:border-primary'
            } rounded-xl text-sm text-white placeholder:text-text-subtle focus:outline-none transition-colors`}
          />
        </div>
        {errors.userName && (
          <p className="text-rose-400 text-xs">{errors.userName.message as string}</p>
        )}
      </Field.Root>

      <Field.Root className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Field.Label className="block font-medium text-white/75 text-xs sm:text-sm">
            Bio
          </Field.Label>
          <span
            className={`text-[11px] ${bioLength > 200 ? 'text-rose-400' : 'text-text-subtle'}`}
          >
            {bioLength}/200
          </span>
        </div>
        <Field.Control
          render={<textarea rows={3} />}
          {...register('bio')}
          name="bio"
          maxLength={200}
          placeholder="Tell the world about yourself..."
          className={`w-full bg-card/80 px-3.5 py-2.5 border ${
            errors.bio ? 'border-rose-500' : 'border-white/10 focus:border-primary'
          } rounded-xl text-sm text-white placeholder:text-text-subtle focus:outline-none transition-colors resize-none`}
        />
        {errors.bio && <p className="text-rose-400 text-xs">{errors.bio.message as string}</p>}
      </Field.Root>

      <Field.Root className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <Field.Label className="block font-medium text-white/75 text-xs sm:text-sm">
            Occupation / Job
          </Field.Label>
          <span
            className={`text-[11px] ${jobLength > 15 ? 'text-rose-400' : 'text-text-subtle'}`}
          >
            {jobLength}/15
          </span>
        </div>
        <Field.Control
          {...register('job')}
          name="job"
          maxLength={15}
          placeholder="Developer, Designer..."
          className={`w-full bg-card/80 px-3.5 py-2.5 border ${
            errors.job ? 'border-rose-500' : 'border-white/10 focus:border-primary'
          } rounded-xl text-sm text-white placeholder:text-text-subtle focus:outline-none transition-colors`}
        />
        {errors.job && <p className="text-rose-400 text-xs">{errors.job.message as string}</p>}
      </Field.Root>

      <div className="flex justify-end items-center gap-3 pt-4 border-white/10 border-t">
        <Link
          href="/profile"
          className="hover:bg-white/10 px-5 py-2 border border-white/15 rounded-full font-bold text-center text-sm transition-colors"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSubmitting || isUploading}
          className="flex items-center gap-2 bg-white hover:bg-white/90 disabled:opacity-50 px-6 py-2 rounded-full font-bold text-black text-sm cursor-pointer transition-colors"
        >
          {(isSubmitting || isUploading) && <Loader2 className="w-4 h-4 animate-spin" />}
          {isUploading ? 'Uploading...' : 'Save Changes'}
        </button>
      </div>
    </>
  );
}
