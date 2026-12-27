import Link from 'next/link';
import { getSurahList } from '@/lib/quran';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'All Surahs | Waikato Muslim Association',
};

export default async function SurahListPage() {
  const surahs = await getSurahList();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-2 text-center text-3xl font-bold text-white">
        All 114 Surahs
      </h1>
      <p className="mb-8 text-center text-slate-400">
        Tap a surah to read the Arabic text with English translation.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {surahs.map((s) => (
          <Link
            key={s.number}
            href={`/quran/surahs/${s.number}`}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-5 py-4 transition hover:border-emerald-600"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600/10 text-sm font-semibold text-emerald-400">
                {s.number}
              </span>
              <div>
                <p className="font-semibold text-white">{s.englishName}</p>
                <p className="text-sm text-slate-500">
                  {s.englishNameTranslation} · {s.numberOfAyahs} ayahs
                </p>
              </div>
            </div>
            <span className="text-lg text-emerald-400">{s.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
