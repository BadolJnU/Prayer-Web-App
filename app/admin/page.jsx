import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [pendingUsers, pendingPosts, eventCount, restaurantCount, offerCount] =
    await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'PENDING'),
      supabase.from('hadith_posts').select('id', { count: 'exact', head: true }).eq('status', 'PENDING'),
      supabase.from('events').select('id', { count: 'exact', head: true }),
      supabase.from('restaurants').select('id', { count: 'exact', head: true }),
      supabase.from('offers').select('id', { count: 'exact', head: true }),
    ]);

  const cards = [
    { label: 'Pending users', value: pendingUsers.count || 0, href: '/admin/users' },
    { label: 'Pending blog posts', value: pendingPosts.count || 0, href: '/admin/blog' },
    { label: 'Events', value: eventCount.count || 0, href: '/admin/events' },
    { label: 'Restaurants', value: restaurantCount.count || 0, href: '/admin/restaurants' },
    { label: 'Offers', value: offerCount.count || 0, href: '/admin/offers' },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-emerald-600"
          >
            <p className="text-3xl font-bold text-emerald-400">{c.value}</p>
            <p className="mt-1 text-sm text-slate-400">{c.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
