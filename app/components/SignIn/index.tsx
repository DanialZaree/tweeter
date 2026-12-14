'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { Field } from '@base-ui/react/field';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { login } from '@/app/lib/actions/actionAuth';
import OAuthButtons from '../OAuthButtons';
import { z } from 'zod';

const schema = z.object({
  userName: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters')
    .regex(/^[a-zA-Z0-9]+$/, 'Username can only contain letters and numbers')
    .toLowerCase(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(64, 'Password must be under 64 characters'),
});

type FormData = z.infer<typeof schema>;

export default function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(data: FormData) {
    const result = await login(data.userName, data.password);
    if (result && !result.success) {
      setError('password', { message: result.error || 'Invalid userName or password' });
    }
  }

  return (
    <form method="POST" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 w-full">
      <OAuthButtons />

      {/* userName */}
      <Field.Root className="flex flex-col gap-1">
        <Field.Label>Username</Field.Label>
        <Field.Control
          {...register('userName')}
          name="userName"
          type="text"
          placeholder="Username"
          autoComplete="username"
          required
          className={`p-2 border ${errors.userName ? 'focus:outline-red-500 border-red-500' : 'focus:outline-white'}`}
        />
        {errors.userName && <p className="text-red-500 text-sm">{errors.userName.message}</p>}
      </Field.Root>

      {/* PASSWORD WITH TOGGLE */}
      <Field.Root className="relative flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <Field.Label>Password</Field.Label>
          <Link
            href="/auth/forgot-password"
            className="text-xs text-[#1d9bf0] hover:underline transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        <div className="relative">
          <Field.Control
            {...register('password')}
            name="password"
            placeholder="Password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            className={`p-2 pr-10 border w-full ${errors.password ? 'focus:outline-red-500 border-red-500' : 'focus:outline-white'}`}
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="top-1/2 right-2 absolute text-gray-500 -translate-y-1/2 cursor-pointer"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
      </Field.Root>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex justify-center items-center bg-foreground hover:bg-foreground/80 hover:data-disabled:bg-gray-50 active:bg-foreground/60 active:data-disabled:bg-gray-50 active:data-disabled:shadow-none active:shadow-[inset_0_1px_3px_rgba(0,0,0,0.1)] m-0 px-3 border border-gray-200 rounded-md outline-0 focus-visible:outline-2 focus-visible:outline-blue-800 h-8 sm:h-9 font-medium text-gray-900 text-xs sm:text-sm cursor-pointer select-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin"></div>
        ) : (
          'Sign in'
        )}
      </button>
    </form>
  );
}
