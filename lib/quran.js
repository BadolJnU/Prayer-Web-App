const BASE_URL = 'https://api.alquran.cloud/v1';

export async function getSurahList() {
  const res = await fetch(`${BASE_URL}/surah`, { next: { revalidate: 60 * 60 * 24 } });
  if (!res.ok) throw new Error('Failed to load surah list');
  const json = await res.json();
  return json.data;
}

export async function getSurah(number) {
  const res = await fetch(`${BASE_URL}/surah/${number}/editions/quran-uthmani,en.sahih`, {
    next: { revalidate: 60 * 60 * 24 },
  });
  if (!res.ok) throw new Error('Failed to load surah');
  const json = await res.json();
  const [arabic, translation] = json.data;
  return { arabic, translation };
}

// A friendly beginner path: Al-Fatiha, then the short, frequently-memorised
// surahs from Juz Amma in an easy-to-hard learning order.
export const BEGINNER_PATH = [
  1, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100,
  99, 97, 96,
];
