import { createClient } from '@/lib/supabase/server';
import { reviewHadithPost, deleteHadithPost } from '@/lib/actions/blog';

export default async function AdminBlogPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from('hadith_posts')
    .select('*, author:profiles(name, department)')
    .order('status')
    .order('created_at', { ascending: false });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Blog moderation</h1>

      <div className="space-y-4">
        {(!posts || posts.length === 0) && (
          <p className="text-slate-500">No posts have been submitted yet.</p>
        )}
        {(posts || []).map((post) => (
          <div key={post.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="mb-2 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-semibold text-white">{post.title}</h2>
                <p className="text-xs text-slate-500">
                  By {post.author?.name || 'unknown'} · {post.source}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${
                  post.status === 'PENDING'
                    ? 'bg-amber-950 text-amber-400'
                    : post.status === 'APPROVED'
                    ? 'bg-emerald-950 text-emerald-400'
                    : 'bg-red-950 text-red-400'
                }`}
              >
                {post.status}
              </span>
            </div>
            <p className="mb-4 whitespace-pre-line text-sm text-slate-300">{post.content}</p>
            <div className="flex gap-2">
              {post.status !== 'APPROVED' && (
                <form action={reviewHadithPost.bind(null, post.id, 'APPROVED')}>
                  <button className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500">
                    Approve
                  </button>
                </form>
              )}
              {post.status !== 'REJECTED' && (
                <form action={reviewHadithPost.bind(null, post.id, 'REJECTED')}>
                  <button className="rounded-md bg-amber-950 px-3 py-1.5 text-xs font-semibold text-amber-400 hover:bg-amber-900">
                    Reject
                  </button>
                </form>
              )}
              <form action={deleteHadithPost.bind(null, post.id)}>
                <button className="rounded-md bg-red-950 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-900">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
