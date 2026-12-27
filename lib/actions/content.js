'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function updateAboutSection(formData) {
  const supabase = await createClient();
  const key = String(formData.get('key'));
  const title = String(formData.get('title') || '');
  const body = String(formData.get('body') || '');

  const { error } = await supabase
    .from('site_content')
    .upsert({ key, title, body }, { onConflict: 'key' });

  if (error) throw new Error(error.message);

  revalidatePath('/about');
  revalidatePath('/admin/about');
}
