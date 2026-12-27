'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { getCurrentUser } from '@/lib/session';

export async function submitHadithPost(_prevState, formData) {
  const user = await getCurrentUser();
  if (!user) return { error: 'Please log in to submit a post.' };
  if (user.role === 'PENDING') {
    return { error: 'Your account is still pending admin approval.' };
  }

  const title = String(formData.get('title') || '').trim();
  const content = String(formData.get('content') || '').trim();
  const source = String(formData.get('source') || '').trim();

  if (title.length < 3) return { error: 'Title is too short.' };
  if (content.length < 20) return { error: 'Please share a bit more detail.' };
  if (source.length < 2) return { error: 'Please cite a source.' };

  const supabase = await createClient();
  const { error } = await supabase.from('hadith_posts').insert({
    title,
    content,
    source,
    author_id: user.id,
    status: 'PENDING',
  });

  if (error) return { error: error.message };

  revalidatePath('/blog');
  return { success: true };
}

export async function reviewHadithPost(id, decision) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('hadith_posts')
    .update({ status: decision })
    .eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/blog');
  revalidatePath('/admin/blog');
}

export async function deleteHadithPost(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('hadith_posts').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/blog');
  revalidatePath('/admin/blog');
}
