'use client';

export default function QuranError({ reset }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-4xl">📡</p>
      <h1 className="mt-4 text-xl font-bold text-white">Couldn&apos;t load Quran data</h1>
      <p className="mt-2 text-slate-400">
        We couldn&apos;t reach the Quran service right now. Please try again.
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
      >
        Try again
      </button>
    </div>
  );
}
