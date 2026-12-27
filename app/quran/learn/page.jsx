import Link from 'next/link';
import { getSurahList, BEGINNER_PATH } from '@/lib/quran';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Learn Quran | Waikato Muslim Association',
};

const lessons = [
  {
    title: '1. Arabic Alphabet & Pronunciation',
    body: 'Learn the 28 letters of the Arabic alphabet, their shapes at the start, middle and end of words, and how each one is correctly pronounced (makhraj).',
  },
  {
    title: '2. Basic Tajweed Rules',
    body: 'Understand harakat (vowel marks), noon sakinah & tanween rules, and how to read with correct rhythm and elongation (madd).',
  },
  {
    title: '3. Memorise Al-Fatiha',
    body: 'The opening chapter, recited in every unit of prayer. Start here before moving on to the short surahs.',
  },
  {
    title: '4. Juz Amma (the short surahs)',
    body: 'Progress through the short, frequently recited surahs from the 30th part of the Quran, from easiest to longer ones.',
  },
];

export default async function LearnQuranPage() {
  const surahs = await getSurahList();
  const path = BEGINNER_PATH.map((num) => surahs.find((s) => s.number === num)).filter(
    Boolean
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-2 text-center text-3xl font-bold text-white">
        Learn Quran from the Beginning
      </h1>
      <p className="mb-10 text-center text-slate-400">
        A simple, structured path for new reciters.
      </p>

      <div className="mb-12 space-y-4">
        {lessons.map((lesson) => (
          <div key={lesson.title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="font-semibold text-white">{lesson.title}</h2>
            <p className="mt-1 text-sm text-slate-400">{lesson.body}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-4 text-xl font-bold text-white">Your reading order</h2>
      <p className="mb-6 text-sm text-slate-400">
        Follow this sequence, tapping each surah to read it in Arabic with
        translation.
      </p>
      <ol className="grid gap-3 sm:grid-cols-2">
        {path.map((s, i) => (
          <li key={s.number}>
            <Link
              href={`/quran/surahs/${s.number}`}
              className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 transition hover:border-emerald-600"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-slate-950">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold text-white">{s.englishName}</span>
                <span className="block text-xs text-slate-500">{s.numberOfAyahs} ayahs</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
