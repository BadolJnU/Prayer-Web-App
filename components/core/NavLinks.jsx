'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/quran', label: 'Quran' },
  { href: '/events', label: 'Events' },
];

export default function NavLinks({ loggedIn, isAdmin, logoutAction }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  return (
    <>
      <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-emerald-400 transition">
            {link.label}
          </Link>
        ))}

        {isAdmin && (
          <Link
            href="/admin"
            className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg text-xs transition"
          >
            Admin Portal
          </Link>
        )}

        {loggedIn ? (
          <form action={logoutAction}>
            <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg text-xs transition">
              Log out
            </button>
          </form>
        ) : (
          <Link
            href="/login"
            className="bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition"
          >
            Log in
          </Link>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={open}
        className="md:hidden flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-slate-800 transition"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-16 md:hidden border-b border-slate-800 bg-slate-900/95 backdrop-blur-md px-6 py-4">
          <div className="flex flex-col gap-1 text-sm font-medium text-slate-300">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 hover:bg-slate-800 hover:text-emerald-400 transition"
              >
                {link.label}
              </Link>
            ))}

            {isAdmin && (
              <Link
                href="/admin"
                className="rounded-lg px-3 py-2.5 hover:bg-slate-800 hover:text-emerald-400 transition"
              >
                Admin Portal
              </Link>
            )}

            {loggedIn ? (
              <form action={logoutAction}>
                <button className="w-full text-left rounded-lg px-3 py-2.5 hover:bg-slate-800 hover:text-emerald-400 transition">
                  Log out
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="rounded-lg px-3 py-2.5 hover:bg-slate-800 hover:text-emerald-400 transition"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
