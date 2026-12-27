import Link from 'next/link';
import { getApprovedHadithPosts } from '@/lib/data';
import { getCurrentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blog | Waikato Muslim Association',
};

export default async function BlogPage() {
  const [posts, user] = await Promise.all([getApprovedHadithPosts(), getCurrentUser()]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h1 className="text-3xl font-bold text-white">Blog &amp; Hadith</h1>
          <p className="mt-1 text-slate-400">
            Hadith shared by the community, reviewed and approved by admins.
          </p>
        </div>
        <Link
          href={user ? '/blog/new' : '/login?next=/blog/new'}
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          Submit a hadith
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-center text-slate-500">
          No posts have been approved yet. Be the first to submit one!
        </p>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h2 className="text-xl font-semibold text-white">{post.title}</h2>
              <p className="mt-3 whitespace-pre-line text-slate-300">{post.content}</p>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                <span>Source: {post.source}</span>
                <span>Shared by {post.author?.name || 'a member'}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
