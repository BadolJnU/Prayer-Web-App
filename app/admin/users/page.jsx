import { createClient } from '@/lib/supabase/server';
import { getCurrentUser, isSuperAdmin } from '@/lib/session';
import { approveUser, rejectUser, setUserRole } from '@/lib/actions/users';

export default async function AdminUsersPage() {
  const supabase = await createClient();
  const [{ data: users }, currentUser] = await Promise.all([
    supabase.from('profiles').select('*').order('role').order('created_at', { ascending: false }),
    getCurrentUser(),
  ]);

  const superAdmin = isSuperAdmin(currentUser?.role);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Users</h1>

      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Study level</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(users || []).map((u) => (
              <tr key={u.id} className="border-t border-slate-800">
                <td className="px-4 py-3 font-medium text-white">{u.name}</td>
                <td className="px-4 py-3 text-slate-400">{u.department}</td>
                <td className="px-4 py-3 text-slate-400">{u.study_level}</td>
                <td className="px-4 py-3 text-slate-400">{u.contact}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold ${
                      u.role === 'PENDING'
                        ? 'bg-amber-950 text-amber-400'
                        : u.role === 'SUPERADMIN'
                        ? 'bg-purple-950 text-purple-400'
                        : u.role === 'ADMIN'
                        ? 'bg-emerald-950 text-emerald-400'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    {u.role === 'PENDING' && (
                      <>
                        <form action={approveUser.bind(null, u.id)}>
                          <button className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500">
                            Approve
                          </button>
                        </form>
                        <form action={rejectUser.bind(null, u.id)}>
                          <button className="rounded-md bg-red-950 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-900">
                            Reject
                          </button>
                        </form>
                      </>
                    )}
                    {superAdmin && u.role === 'USER' && (
                      <form action={setUserRole.bind(null, u.id, 'ADMIN')}>
                        <button className="rounded-md bg-purple-950 px-3 py-1.5 text-xs font-semibold text-purple-400 hover:bg-purple-900">
                          Make admin
                        </button>
                      </form>
                    )}
                    {superAdmin && u.role === 'ADMIN' && (
                      <form action={setUserRole.bind(null, u.id, 'USER')}>
                        <button className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700">
                          Revoke admin
                        </button>
                      </form>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
