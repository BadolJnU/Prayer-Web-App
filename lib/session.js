import { createClient } from '@/lib/supabase/server';

export async function getCurrentUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (!profile) {
    return { id: user.id, email: user.email, role: 'PENDING', profile: null };
  }

  return { id: user.id, email: user.email, role: profile.role, profile };
}

export function isAdmin(role) {
  return role === 'ADMIN' || role === 'SUPERADMIN';
}

export function isSuperAdmin(role) {
  return role === 'SUPERADMIN';
}
