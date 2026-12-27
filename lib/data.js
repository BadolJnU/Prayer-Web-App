import { createClient } from '@/lib/supabase/server';

export const ABOUT_KEYS = [
  { key: 'about_intro', title: 'About the Waikato Muslim Association' },
  { key: 'about_motivation', title: 'Our Motivation' },
  { key: 'about_prayer_room', title: 'Prayer Room Location' },
  { key: 'about_facilities', title: 'Our Facilities' },
];

export async function getAboutContent() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_content')
    .select('*')
    .in(
      'key',
      ABOUT_KEYS.map((c) => c.key)
    );

  return ABOUT_KEYS.map((c) => {
    const row = (data || []).find((r) => r.key === c.key);
    return { key: c.key, title: row?.title ?? c.title, body: row?.body ?? '' };
  });
}

export async function getApprovedHadithPosts() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('hadith_posts')
    .select('*, author:profiles(name)')
    .eq('status', 'APPROVED')
    .order('created_at', { ascending: false });
  return data || [];
}

export async function getPublishedEvents() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('events')
    .select('*')
    .eq('is_published', true)
    .order('start_time', { ascending: true });
  return data || [];
}

export async function getPublishedRestaurants() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('restaurants')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });
  return data || [];
}

export async function getPublishedOffers() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('offers')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });
  return data || [];
}

export function partitionEvents(events) {
  const now = Date.now();
  const upcoming = events.filter(
    (e) => new Date(e.end_time || e.start_time).getTime() >= now
  );
  const past = events.filter(
    (e) => new Date(e.end_time || e.start_time).getTime() < now
  );
  return { upcoming, past };
}
