import type { Metadata } from 'next';
import ForgotPassword from '@/app/components/ForgotPassword';

export const metadata: Metadata = {
  title: 'Forgot Password',
  description: 'Reset your Boblo account password using a verification code.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ForgotPasswordPage() {
  return <ForgotPassword />;
}
