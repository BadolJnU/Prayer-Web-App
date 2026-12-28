import Link from 'next/link';
import { getCurrentUser, isAdmin } from '@/lib/session';
import { logoutAction } from '@/lib/actions/auth';
import NavLinks from '@/components/core/NavLinks';

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
          UmmahConnect
        </Link>
        <NavLinks loggedIn={!!user} isAdmin={isAdmin(user?.role)} logoutAction={logoutAction} />
      </div>
    </nav>
  );
}
