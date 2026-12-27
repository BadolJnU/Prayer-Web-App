'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function approveUser(userId) {
  const supabase = await createClient();
  const { error } = await supabase.rpc('approve_user', { target_id: userId });
  if (error) throw new Error(error.message);
  revalidatePath('/admin/users');
}

export async function rejectUser(userId) {
  const supabase = await createClient();
  const { error } = await supabase.rpc('reject_user', { target_id: userId });
  if (error) throw new Error(error.message);
  revalidatePath('/admin/users');
}

export async function setUserRole(userId, role) {
  const supabase = await createClient();
  const { error } = await supabase.rpc('set_user_role', {
    target_id: userId,
    new_role: role,
  });
  if (error) throw new Error(error.message);
  revalidatePath('/admin/users');
}
