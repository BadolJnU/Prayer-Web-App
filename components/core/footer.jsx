import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <h3 className="mb-3 text-lg font-semibold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
            UmmahConnect
          </h3>
          <p className="text-sm leading-relaxed text-slate-500">
            Serving the Muslim community in Hamilton with prayer facilities,
            education, and events.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-emerald-400">Home</Link></li>
            <li><Link href="/about" className="hover:text-emerald-400">About</Link></li>
            <li><Link href="/blog" className="hover:text-emerald-400">Blog</Link></li>
            <li><Link href="/quran" className="hover:text-emerald-400">Quran</Link></li>
            <li><Link href="/events" className="hover:text-emerald-400">Events</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Community
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/#restaurants" className="hover:text-emerald-400">Halal restaurants</Link></li>
            <li><Link href="/offers" className="hover:text-emerald-400">Supermarket offers</Link></li>
            <li><Link href="/signup" className="hover:text-emerald-400">Create an account</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Contact
          </h4>
          <p className="text-sm text-slate-500">Hamilton, New Zealand</p>
          <p className="mt-1 text-sm text-slate-500">info@waikatomuslim.org.nz</p>
        </div>
      </div>
      <div className="border-t border-slate-900 py-4 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Waikato Muslim Association. All rights reserved.
      </div>
    </footer>
  );
}
