'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { updateProfile } from '@/app/lib/actions/actionProfile';
import { getGradientFromName } from '@/app/lib/avatar';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { uploadImage } from '@/app/lib/actions/upload';
import { toast } from '@/app/store/useToastStore';

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(30, 'Name must be 30 characters or less')
    .refine((val) => !/[<>]/.test(val), { message: 'Name cannot contain < or > characters' }),
  userName: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be 20 characters or less')
    .regex(/^[a-zA-Z0-9]+$/, 'Username can only contain letters and numbers')
    .toLowerCase(),
  bio: z
    .string()
    .trim()
    .max(200, 'Bio must be 200 characters or less')
    .refine((val) => !val || !/[<>]/.test(val), { message: 'Bio cannot contain < or > characters' })
    .optional()
    .nullable(),
  job: z
    .string()
    .trim()
    .max(15, 'Job must be 15 characters or less')
    .refine((val) => !val || !/[<>]/.test(val), { message: 'Job cannot contain < or > characters' })
    .optional()
    .nullable(),
  location: z
    .string()
    .trim()
    .max(30, 'Location must be 30 characters or less')
    .refine((val) => !val || !/[<>]/.test(val), {
      message: 'Location cannot contain < or > characters',
    })
    .optional()
    .nullable(),
  website: z
    .string()
    .trim()
    .max(100, 'Website must be 100 characters or less')
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const normalized = /^https?:\/\//i.test(val) ? val : `https://${val}`;
          const parsed = new URL(normalized);
          return parsed.protocol === 'http:' || parsed.protocol === 'https:';
        } catch {
          return false;
        }
      },
      { message: 'Please enter a valid website URL' },
    )
    .optional()
    .nullable(),
  birthDate: z.string().optional().nullable(),
});

type FormData = z.infer<typeof schema>;

import EditProfileHeader from './EditProfileHeader';
import ProfileImageSection from './ProfileImageSection';
import ProfileFormFields from './ProfileFormFields';

interface UserProfileData {
  id: string;
  name?: string | null;
  userName?: string | null;
  bio?: string | null;
  job?: string | null;
  location?: string | null;
  website?: string | null;
  birthDate?: Date | string | null;
  avatar?: string | null;
  coverImage?: string | null;
}

function formatDateForInput(date?: Date | string | null): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export default function EditProfileForm({ initialUser }: { initialUser: UserProfileData }) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setError: setFieldError,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialUser.name || '',
      userName: initialUser.userName || '',
      bio: initialUser.bio || '',
      job: initialUser.job || '',
      location: initialUser.location || '',
      website: initialUser.website || '',
      birthDate: formatDateForInput(initialUser.birthDate),
    },
  });

  const name = watch('name');
  const userName = watch('userName');
  const bio = watch('bio');
  const job = watch('job');
  const location = watch('location');
  const website = watch('website');
  const birthDate = watch('birthDate');
  const [avatar, setAvatar] = useState(initialUser.avatar || '');
  const [coverImage, setCoverImage] = useState(initialUser.coverImage || '');

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const isUploading = isUploadingAvatar || isUploadingCover;

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const triggerAvatarUpload = () => {
    avatarInputRef.current?.click();
  };

  const triggerCoverUpload = () => {
    coverInputRef.current?.click();
  };

  const bgGradient = getGradientFromName(userName || initialUser.userName);

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void,
    isAvatar: boolean = false,
  ) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8MB
    if (file.size > MAX_SIZE_BYTES) {
      setError('File size must be under 8MB');
      return;
    }

    try {
      if (isAvatar) {
        setIsUploadingAvatar(true);
      } else {
        setIsUploadingCover(true);
      }
      const formData = new FormData();
      formData.append('file', file);
      const uploadRes = await uploadImage(formData, isAvatar ? 'avatars' : 'covers');
      if (!uploadRes.success || !uploadRes.url) {
        throw new Error(uploadRes.error || 'Failed to upload image');
      }
      setter(uploadRes.url);
    } catch (err: any) {
      console.error('Error uploading file:', err);
      setError(err.message || 'Failed to upload image');
    } finally {
      if (isAvatar) {
        setIsUploadingAvatar(false);
      } else {
        setIsUploadingCover(false);
      }
    }
  };

  const onSubmit = async (data: FormData) => {
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await updateProfile({
        name: data.name,
        userName: data.userName,
        bio: data.bio || '',
        job: data.job || '',
        location: data.location || '',
        website: data.website || '',
        birthDate: data.birthDate || '',
        avatar,
        coverImage,
      });

      if (!res.success) {
        if (res.error === 'Username already taken') {
          setFieldError('userName', { message: 'Username already taken' });
        } else if (res.error === 'Name is required') {
          setFieldError('name', { message: 'Name is required' });
        } else if (res.error?.toLowerCase().includes('username')) {
          setFieldError('userName', { message: res.error });
        } else {
          setError(res.error || 'Failed to update profile');
        }
        setIsSubmitting(false);
        return;
      }

      toast.success('Profile updated');
      router.push('/profile');
      router.refresh();
    } catch (err: any) {
      const msg = err.message || 'An unexpected error occurred';
      setError(msg);
      toast.error(msg);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-black w-full min-h-screen text-white">
      <div className="mx-auto border-white/10 sm:border-x w-full max-w-2xl min-h-screen">
        <EditProfileHeader isSubmitting={isSubmitting} isUploading={isUploading} />

        <form id="edit-profile-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6 p-4">
          {error && (
            <div className="bg-red-500/10 p-3 border border-red-500/50 rounded-lg font-medium text-red-400 text-sm">
              {error}
            </div>
          )}

          <ProfileImageSection
            name={name}
            userName={userName}
            avatar={avatar}
            coverImage={coverImage}
            bgGradient={bgGradient}
            isUploadingAvatar={isUploadingAvatar}
            isUploadingCover={isUploadingCover}
            setIsUploadingAvatar={setIsUploadingAvatar}
            setIsUploadingCover={setIsUploadingCover}
            setAvatar={setAvatar}
            setCoverImage={setCoverImage}
            avatarInputRef={avatarInputRef}
            coverInputRef={coverInputRef}
            triggerAvatarUpload={triggerAvatarUpload}
            triggerCoverUpload={triggerCoverUpload}
            handleFileUpload={handleFileUpload}
          />

          <ProfileFormFields
            isSubmitting={isSubmitting}
            isUploading={isUploading}
            register={register}
            errors={errors}
            nameLength={name?.length ?? 0}
            bioLength={bio?.length ?? 0}
            locationLength={location?.length ?? 0}
            websiteLength={website?.length ?? 0}
            jobLength={job?.length ?? 0}
            birthDateValue={birthDate || ''}
            onBirthDateChange={(val) => setValue('birthDate', val, { shouldDirty: true })}
          />
        </form>
      </div>
    </div>
  );
}
