import Link from 'next/link';

export const metadata = {
  title: 'Quran | Waikato Muslim Association',
};

export default function QuranHome() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-2 text-center text-3xl font-bold text-white">
        The Holy Quran
      </h1>
      <p className="mb-10 text-center text-slate-400">
        Choose how you&apos;d like to explore the Quran.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/quran/learn"
          className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center transition hover:-translate-y-1 hover:border-emerald-600"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600/10 text-3xl">
            📖
          </div>
          <h2 className="text-xl font-semibold text-white group-hover:text-emerald-400">
            Learn Quran from the Beginning
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            A structured path for beginners, starting with Al-Fatiha and the
            short surahs.
          </p>
        </Link>

        <Link
          href="/quran/surahs"
          className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center transition hover:-translate-y-1 hover:border-emerald-600"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600/10 text-3xl">
            🕋
          </div>
          <h2 className="text-xl font-semibold text-white group-hover:text-emerald-400">
            Browse Every Surah with Translation
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            All 114 surahs in Arabic with English translation, side by side.
          </p>
        </Link>
      </div>
    </div>
  );
}
