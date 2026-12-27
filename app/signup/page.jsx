import Link from 'next/link';
import SignupForm from '@/components/auth/SignupForm';

export const metadata = {
  title: 'Sign up | Waikato Muslim Association',
};

export default function SignupPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-24">
      <h1 className="mb-2 text-center text-3xl font-bold text-white">Sign up</h1>
      <p className="mb-8 text-center text-slate-400">
        Create an account to post blog content and join the community.
      </p>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
        <SignupForm />
      </div>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-emerald-400 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
