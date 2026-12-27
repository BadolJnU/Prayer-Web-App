import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';
import HadithForm from '@/components/HadithForm';

export const dynamic = 'force-dynamic';

export default async function NewHadithPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/blog/new');

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="mb-2 text-3xl font-bold text-white">Submit a Hadith</h1>
      <p className="mb-8 text-slate-400">
        Your post will be reviewed by an admin before it appears on the blog.
      </p>
      {user.role === 'PENDING' ? (
        <p className="rounded-lg bg-amber-950/50 border border-amber-900 px-4 py-3 text-sm text-amber-300">
          Your account is still pending admin approval. You&apos;ll be able to post
          once approved.
        </p>
      ) : (
        <HadithForm />
      )}
    </div>
  );
}
