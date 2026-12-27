import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser, isAdmin } from '@/lib/session';

export const dynamic = 'force-dynamic';

const navItems = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/blog', label: 'Blog' },
  { href: '/admin/events', label: 'Events' },
  { href: '/admin/restaurants', label: 'Restaurants' },
  { href: '/admin/offers', label: 'Offers' },
  { href: '/admin/about', label: 'About page' },
];

export default async function AdminLayout({ children }) {
  const user = await getCurrentUser();
  if (!user || !isAdmin(user.role)) redirect('/');

  return (
    <div className="mx-auto flex max-w-6xl gap-8 px-6 py-10">
      <aside className="w-52 shrink-0">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Admin dashboard
        </p>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
