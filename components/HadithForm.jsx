'use client';

import { useActionState, useEffect, useRef } from 'react';
import { submitHadithPost } from '@/lib/actions/blog';

const initialState = {};

export default function HadithForm() {
  const [state, formAction, pending] = useActionState(submitHadithPost, initialState);
  const formRef = useRef(null);

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      {state.error && (
        <p className="rounded-lg bg-red-950/50 border border-red-900 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="rounded-lg bg-emerald-950/50 border border-emerald-900 px-4 py-3 text-sm text-emerald-300">
          Thank you! Your post has been submitted and is awaiting admin approval.
        </p>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Title</label>
        <input
          name="title"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          placeholder="e.g. The Virtue of Kindness"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">
          Hadith / content
        </label>
        <textarea
          name="content"
          required
          rows={6}
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          placeholder="Share the hadith text and any explanation..."
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-300">Source</label>
        <input
          name="source"
          required
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
          placeholder="e.g. Sahih al-Bukhari 6011"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
      >
        {pending ? 'Submitting…' : 'Submit for review'}
      </button>
    </form>
  );
}
