import Link from 'next/link';
import { Suspense } from 'react';
import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Log in | Waikato Muslim Association',
};

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-24">
      <h1 className="mb-2 text-center text-3xl font-bold text-white">Log in</h1>
      <p className="mb-8 text-center text-slate-400">
        Welcome back to the Waikato Muslim Association.
      </p>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>

      <p className="mt-6 text-center text-sm text-slate-400">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="font-semibold text-emerald-400 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
