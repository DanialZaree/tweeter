'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, KeyRound, Mail, Loader2 } from 'lucide-react';
import { Field } from '@base-ui/react/field';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  requestPasswordReset,
  verifyPasswordResetOtp,
  resetPassword,
} from '@/app/lib/actions/actionAuth';
import { Otp } from '../Otp';
import { toast } from '@/app/store/useToastStore';

const emailSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').toLowerCase(),
});

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(64, 'Password must be under 64 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type EmailFormData = z.infer<typeof emailSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

export default function ForgotPassword() {
  const router = useRouter();
  const [step, setStep] = useState<'email' | 'otp' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [verifiedCode, setVerifiedCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const emailForm = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const passwordForm = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  async function onEmailSubmit(data: EmailFormData) {
    const res = await requestPasswordReset(data.email);
    if (!res.success) {
      emailForm.setError('email', { message: res.error || 'Failed to send reset code' });
      return;
    }
    setEmail(data.email);
    setStep('otp');
    toast.info('If an account exists, a reset code was sent');
  }

  async function handleVerifyOtp(code: string) {
    const res = await verifyPasswordResetOtp(email, code);
    if (!res.success) {
      return { success: false, error: res.error || 'Invalid or expired code' };
    }
    setVerifiedCode(code);
    setStep('reset');
    return { success: true };
  }

  async function handleResendOtp() {
    const res = await requestPasswordReset(email);
    if (!res.success) {
      toast.error(res.error || 'Failed to resend code');
      throw new Error(res.error || 'Failed to resend code');
    }
    toast.info('Reset code sent');
  }

  async function onPasswordSubmit(data: PasswordFormData) {
    const res = await resetPassword(email, verifiedCode, data.password);
    if (!res.success) {
      passwordForm.setError('password', {
        message: res.error || 'Failed to reset password',
      });
      toast.error(res.error || 'Failed to reset password');
      return;
    }

    toast.success('Password updated! You can sign in now');
    router.push('/auth');
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full p-4 sm:p-6">
      <div className="w-full max-w-xs sm:max-w-sm">
        <Link
          href="/auth"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-text-muted hover:text-white transition-colors mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Sign In
        </Link>

        {step === 'email' && (
          <form
            onSubmit={emailForm.handleSubmit(onEmailSubmit)}
            className="flex flex-col gap-4 w-full p-5 rounded-2xl bg-card border border-white/10 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-1">
                <Mail className="w-5 h-5" />
              </div>
              <h1 className="text-lg font-bold text-white tracking-tight">Forgot password?</h1>
              <p className="text-xs sm:text-sm text-text-muted">
                Enter your account email and we&apos;ll send you a 4-digit reset code.
              </p>
            </div>

            <Field.Root className="flex flex-col gap-1">
              <Field.Label className="text-xs sm:text-sm text-white/80">Email</Field.Label>
              <Field.Control
                {...emailForm.register('email')}
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                className={`p-2.5 rounded-lg bg-black/50 border text-sm text-white placeholder:text-text-subtle focus:outline-none ${
                  emailForm.formState.errors.email
                    ? 'border-rose-500'
                    : 'border-white/15 focus:border-[#1d9bf0]'
                }`}
              />
              {emailForm.formState.errors.email && (
                <p className="text-rose-400 text-xs">
                  {emailForm.formState.errors.email.message}
                </p>
              )}
            </Field.Root>

            <button
              type="submit"
              disabled={emailForm.formState.isSubmitting}
              className="flex justify-center items-center gap-2 bg-white hover:bg-white/90 text-black font-semibold text-sm h-10 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {emailForm.formState.isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Send Reset Code'
              )}
            </button>
          </form>
        )}

        {step === 'otp' && (
          <Otp
            email={email}
            length={4}
            onVerifySuccess={handleVerifyOtp}
            onResendCode={handleResendOtp}
            onChangeEmail={() => setStep('email')}
          />
        )}

        {step === 'reset' && (
          <form
            onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
            className="flex flex-col gap-4 w-full p-5 rounded-2xl bg-card border border-white/10 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-1">
                <KeyRound className="w-5 h-5" />
              </div>
              <h1 className="text-lg font-bold text-white tracking-tight">Set new password</h1>
              <p className="text-xs sm:text-sm text-text-muted">
                Choose a new password for <span className="text-white/90">{email}</span>.
              </p>
            </div>

            <Field.Root className="flex flex-col gap-1">
              <Field.Label className="text-xs sm:text-sm text-white/80">New Password</Field.Label>
              <div className="relative">
                <Field.Control
                  {...passwordForm.register('password')}
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
                  required
                  className={`p-2.5 pr-10 rounded-lg bg-black/50 border text-sm text-white placeholder:text-text-subtle focus:outline-none w-full ${
                    passwordForm.formState.errors.password
                      ? 'border-rose-500'
                      : 'border-white/15 focus:border-[#1d9bf0]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="top-1/2 right-2.5 absolute text-text-muted hover:text-white -translate-y-1/2 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {passwordForm.formState.errors.password && (
                <p className="text-rose-400 text-xs">
                  {passwordForm.formState.errors.password.message}
                </p>
              )}
            </Field.Root>

            <Field.Root className="flex flex-col gap-1">
              <Field.Label className="text-xs sm:text-sm text-white/80">
                Confirm Password
              </Field.Label>
              <div className="relative">
                <Field.Control
                  {...passwordForm.register('confirmPassword')}
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Re-enter new password"
                  autoComplete="new-password"
                  required
                  className={`p-2.5 pr-10 rounded-lg bg-black/50 border text-sm text-white placeholder:text-text-subtle focus:outline-none w-full ${
                    passwordForm.formState.errors.confirmPassword
                      ? 'border-rose-500'
                      : 'border-white/15 focus:border-[#1d9bf0]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  className="top-1/2 right-2.5 absolute text-text-muted hover:text-white -translate-y-1/2 cursor-pointer"
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {passwordForm.formState.errors.confirmPassword && (
                <p className="text-rose-400 text-xs">
                  {passwordForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </Field.Root>

            <button
              type="submit"
              disabled={passwordForm.formState.isSubmitting}
              className="flex justify-center items-center gap-2 bg-white hover:bg-white/90 text-black font-semibold text-sm h-10 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {passwordForm.formState.isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Reset Password'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
