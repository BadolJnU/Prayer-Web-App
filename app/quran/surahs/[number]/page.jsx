import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSurah } from '@/lib/quran';

export const dynamic = 'force-dynamic';

export default async function SurahDetailPage({ params }) {
  const { number: numberParam } = await params;
  const number = Number(numberParam);
  if (!Number.isInteger(number) || number < 1 || number > 114) notFound();

  const { arabic, translation } = await getSurah(number);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/quran/surahs" className="text-sm text-emerald-400 hover:underline">
          ← All surahs
        </Link>
        <div className="flex gap-3 text-sm">
          {number > 1 && (
            <Link href={`/quran/surahs/${number - 1}`} className="text-emerald-400 hover:underline">
              ← Previous
            </Link>
          )}
          {number < 114 && (
            <Link href={`/quran/surahs/${number + 1}`} className="text-emerald-400 hover:underline">
              Next →
            </Link>
          )}
        </div>
      </div>

      <div className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-400">
          Surah {arabic.number} · {arabic.revelationType}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-white">{arabic.englishName}</h1>
        <p className="text-slate-400">{arabic.englishNameTranslation}</p>
      </div>

      <div className="space-y-6">
        {arabic.ayahs.map((ayah, i) => (
          <div key={ayah.number} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600/10 text-xs font-semibold text-emerald-400">
                {ayah.numberInSurah}
              </span>
            </div>
            <p dir="rtl" lang="ar" className="mb-3 text-right text-2xl leading-loose text-white">
              {ayah.text}
            </p>
            <p className="text-slate-400">{translation.ayahs[i]?.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
