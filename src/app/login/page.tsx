import type { Metadata } from 'next';
import { LoginCard } from '@/features/auth';

export const metadata: Metadata = { title: 'Login' };

export default function LoginPage() {
  return <LoginCard />;
}
