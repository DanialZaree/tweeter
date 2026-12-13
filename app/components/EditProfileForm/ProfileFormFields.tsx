'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Loader2, MapPin, Link2, Briefcase, Calendar as CalendarIcon, ChevronDown, X } from 'lucide-react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { Field } from '@base-ui/react/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';

interface ProfileFormFieldsProps {
  isSubmitting: boolean;
  isUploading: boolean;
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  nameLength?: number;
  bioLength?: number;
  locationLength?: number;
  websiteLength?: number;
  jobLength?: number;
  birthDateValue?: string;
  onBirthDateChange?: (val: string) => void;
}

function getBoxClasses(hasError: boolean) {
  return `group rounded-xl border bg-black/60 px-3.5 pt-2 pb-2.5 transition-colors ${
    hasError
      ? 'border-rose-500 focus-within:border-rose-500'
      : 'border-white/15 focus-within:border-[#1d9bf0]'
  }`;
}

export default function ProfileFormFields({
  isSubmitting,
  isUploading,
  register,
  errors,
  nameLength = 0,
  bioLength = 0,
  locationLength = 0,
  websiteLength = 0,
  jobLength = 0,
  birthDateValue = '',
  onBirthDateChange,
}: ProfileFormFieldsProps) {
  const [calendarOpen, setCalendarOpen] = useState(false);

  const selectedDate = birthDateValue ? new Date(`${birthDateValue}T00:00:00`) : undefined;
  const isValidDate = selectedDate && !Number.isNaN(selectedDate.getTime());

  const formattedBirthDate = isValidDate
    ? selectedDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  const handleSelectDate = (date?: Date) => {
    if (!onBirthDateChange) return;
    if (!date) {
      onBirthDateChange('');
      return;
    }
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    onBirthDateChange(`${y}-${m}-${d}`);
    setCalendarOpen(false);
  };
  return (
    <div className="flex flex-col gap-4">
      {/* Name */}
      <Field.Root className="flex flex-col gap-1">
        <div className={getBoxClasses(!!errors.name)}>
          <div className="flex items-center justify-between mb-0.5">
            <Field.Label className="text-xs font-medium text-text-muted group-focus-within:text-[#1d9bf0] transition-colors">
              Name <span className="text-rose-400">*</span>
            </Field.Label>
            <span
              className={`text-[11px] ${nameLength > 30 ? 'text-rose-400' : 'text-text-subtle'}`}
            >
              {nameLength} / 30
            </span>
          </div>
          <Field.Control
            {...register('name')}
            name="name"
            maxLength={30}
            placeholder="Your display name"
            className="w-full bg-transparent text-[15px] text-white placeholder:text-text-subtle focus:outline-none"
          />
        </div>
        {errors.name && (
          <p className="text-rose-400 text-xs px-1">{errors.name.message as string}</p>
        )}
      </Field.Root>

      {/* Username */}
      <Field.Root className="flex flex-col gap-1">
        <div className={getBoxClasses(!!errors.userName)}>
          <Field.Label className="block text-xs font-medium text-text-muted group-focus-within:text-[#1d9bf0] transition-colors mb-0.5">
            Username <span className="text-rose-400">*</span>
          </Field.Label>
          <div className="flex items-center gap-1">
            <span className="text-text-muted text-[15px] select-none">@</span>
            <Field.Control
              {...register('userName')}
              name="userName"
              maxLength={20}
              placeholder="username"
              className="w-full bg-transparent text-[15px] text-white placeholder:text-text-subtle focus:outline-none"
            />
          </div>
        </div>
        {errors.userName && (
          <p className="text-rose-400 text-xs px-1">{errors.userName.message as string}</p>
        )}
      </Field.Root>

      {/* Bio */}
      <Field.Root className="flex flex-col gap-1">
        <div className={getBoxClasses(!!errors.bio)}>
          <div className="flex items-center justify-between mb-0.5">
            <Field.Label className="text-xs font-medium text-text-muted group-focus-within:text-[#1d9bf0] transition-colors">
              Bio
            </Field.Label>
            <span
              className={`text-[11px] ${bioLength > 200 ? 'text-rose-400' : 'text-text-subtle'}`}
            >
              {bioLength} / 200
            </span>
          </div>
          <Field.Control
            render={<textarea rows={3} />}
            {...register('bio')}
            name="bio"
            maxLength={200}
            placeholder="Tell the world about yourself..."
            className="w-full bg-transparent text-[15px] text-white placeholder:text-text-subtle focus:outline-none resize-none leading-relaxed"
          />
        </div>
        {errors.bio && <p className="text-rose-400 text-xs px-1">{errors.bio.message as string}</p>}
      </Field.Root>

      {/* Location */}
      <Field.Root className="flex flex-col gap-1">
        <div className={getBoxClasses(!!errors.location)}>
          <div className="flex items-center justify-between mb-0.5">
            <Field.Label className="inline-flex items-center gap-1 text-xs font-medium text-text-muted group-focus-within:text-[#1d9bf0] transition-colors">
              <MapPin className="w-3.5 h-3.5" />
              Location
            </Field.Label>
            <span
              className={`text-[11px] ${locationLength > 30 ? 'text-rose-400' : 'text-text-subtle'}`}
            >
              {locationLength} / 30
            </span>
          </div>
          <Field.Control
            {...register('location')}
            name="location"
            maxLength={30}
            placeholder="San Francisco, CA"
            className="w-full bg-transparent text-[15px] text-white placeholder:text-text-subtle focus:outline-none"
          />
        </div>
        {errors.location && (
          <p className="text-rose-400 text-xs px-1">{errors.location.message as string}</p>
        )}
      </Field.Root>

      {/* Website */}
      <Field.Root className="flex flex-col gap-1">
        <div className={getBoxClasses(!!errors.website)}>
          <div className="flex items-center justify-between mb-0.5">
            <Field.Label className="inline-flex items-center gap-1 text-xs font-medium text-text-muted group-focus-within:text-[#1d9bf0] transition-colors">
              <Link2 className="w-3.5 h-3.5" />
              Website
            </Field.Label>
            <span
              className={`text-[11px] ${websiteLength > 100 ? 'text-rose-400' : 'text-text-subtle'}`}
            >
              {websiteLength} / 100
            </span>
          </div>
          <Field.Control
            {...register('website')}
            name="website"
            maxLength={100}
            placeholder="https://boblo.ir"
            className="w-full bg-transparent text-[15px] text-white placeholder:text-text-subtle focus:outline-none"
          />
        </div>
        {errors.website && (
          <p className="text-rose-400 text-xs px-1">{errors.website.message as string}</p>
        )}
      </Field.Root>

      {/* Job & Birth date side by side on sm+ — matched heights & alignment */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
        <Field.Root className="flex flex-col gap-1">
          <div className={`${getBoxClasses(!!errors.job)} flex flex-col justify-between h-full`}>
            <div className="flex items-center justify-between h-4.5 mb-1">
              <Field.Label className="inline-flex items-center gap-1 text-xs font-medium text-text-muted group-focus-within:text-[#1d9bf0] transition-colors">
                <Briefcase className="w-3.5 h-3.5 shrink-0" />
                Job / Role
              </Field.Label>
              <span
                className={`text-[11px] tabular-nums ${jobLength > 15 ? 'text-rose-400' : 'text-text-subtle'}`}
              >
                {jobLength} / 15
              </span>
            </div>
            <Field.Control
              {...register('job')}
              name="job"
              maxLength={15}
              placeholder="Developer, Designer..."
              className="w-full h-6 leading-6 bg-transparent text-[15px] text-white placeholder:text-text-subtle focus:outline-none"
            />
          </div>
          {errors.job && (
            <p className="text-rose-400 text-xs px-1">{errors.job.message as string}</p>
          )}
        </Field.Root>

        <div className="flex flex-col gap-1">
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <div
              className={`${getBoxClasses(!!errors.birthDate)} flex flex-col justify-between h-full ${
                calendarOpen ? 'border-[#1d9bf0]' : ''
              }`}
            >
              <div className="flex items-center justify-between h-4.5 mb-1">
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                    calendarOpen ? 'text-[#1d9bf0]' : 'text-text-muted'
                  }`}
                >
                  <CalendarIcon className="w-3.5 h-3.5 shrink-0" />
                  Birth date
                </span>
                {isValidDate && onBirthDateChange && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBirthDateChange('');
                    }}
                    aria-label="Clear birth date"
                    className="text-text-subtle hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <PopoverTrigger
                type="button"
                className="flex items-center justify-between w-full h-6 leading-6 text-left text-[15px] focus:outline-none cursor-pointer"
              >
                <span className={formattedBirthDate ? 'text-white' : 'text-text-subtle'}>
                  {formattedBirthDate || 'Select date'}
                </span>
                <ChevronDown className="w-4 h-4 text-text-muted shrink-0" />
              </PopoverTrigger>
            </div>

            <PopoverContent
              align="end"
              className="w-auto p-0 bg-[#11161d] border border-white/10 rounded-xl shadow-2xl"
            >
              <Calendar
                mode="single"
                captionLayout="dropdown"
                selected={isValidDate ? selectedDate : undefined}
                defaultMonth={isValidDate ? selectedDate : new Date(2000, 0)}
                startMonth={new Date(1920, 0)}
                endMonth={new Date()}
                disabled={(date) => date > new Date()}
                onSelect={handleSelectDate}
              />
            </PopoverContent>
          </Popover>
          {errors.birthDate && (
            <p className="text-rose-400 text-xs px-1">{errors.birthDate.message as string}</p>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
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
    </div>
  );
}
