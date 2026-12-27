'use client';

import { useActionState, useState } from 'react';
import Link from 'next/link';
import { signupAction } from '@/lib/actions/auth';

const initialState = {};

const studyLevels = [
  { value: 'UNDERGRADUATE', label: 'Undergraduate' },
  { value: 'POSTGRADUATE', label: 'Postgraduate' },
  { value: 'PHD', label: 'PhD' },
  { value: 'STAFF', label: 'Staff' },
  { value: 'OTHER', label: 'Other' },
];

export default function SignupForm() {
  const [state, formAction, pending] = useActionState(signupAction, initialState);
  const [isOutside, setIsOutside] = useState(false);

  if (state.success) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center">
        <p className="text-3xl">✅</p>
        <h2 className="mt-3 text-xl font-semibold text-white">Account created</h2>
        <p className="mt-2 text-slate-400">
          If email confirmation is required, check your inbox first. Either way, your
          account is pending admin approval before you can post to the blog.
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          Go to login
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <p className="rounded-lg bg-red-950/50 border border-red-900 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Full name</label>
        <input
          name="name"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 flex items-center gap-2 text-sm font-medium text-slate-300">
          <input
            type="checkbox"
            name="isOutside"
            checked={isOutside}
            onChange={(e) => setIsOutside(e.target.checked)}
            className="h-4 w-4 rounded border-slate-700"
          />
          I&apos;m not affiliated with a university department
        </label>
        <input
          name="department"
          required
          defaultValue={isOutside ? 'Outside' : ''}
          disabled={isOutside}
          placeholder={isOutside ? 'Outside' : 'e.g. Computer Science'}
          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none disabled:opacity-50"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Study level</label>
        <select
          name="studyLevel"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        >
          {studyLevels.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Email</label>
        <input
          type="email"
          name="email"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Contact number</label>
        <input
          name="contact"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Password</label>
        <input
          type="password"
          name="password"
          required
          minLength={8}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
      >
        {pending ? 'Creating account…' : 'Create account'}
      </button>
    </form>
  );
}
