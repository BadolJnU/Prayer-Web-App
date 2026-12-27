import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/session';

export const dynamic = 'force-dynamic';

export default async function PendingApprovalPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  if (user.role !== 'PENDING') redirect('/');

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-4xl">⏳</p>
      <h1 className="mt-4 text-2xl font-bold text-white">
        Your account is pending approval
      </h1>
      <p className="mt-3 text-slate-400">
        Thanks for signing up. An admin needs to approve your account before you can
        post to the blog. You can still browse prayer times, events and the Quran in
        the meantime.
      </p>
    </div>
  );
}
