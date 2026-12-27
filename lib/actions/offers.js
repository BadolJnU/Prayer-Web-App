'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCurrentUser } from '@/lib/session';

function parseForm(formData) {
  const store = String(formData.get('store') || '');
  const title = String(formData.get('title') || '').trim();
  const description = String(formData.get('description') || '').trim();
  const imageUrl = String(formData.get('imageUrl') || '').trim();
  const validFrom = String(formData.get('validFrom') || '');
  const validTo = String(formData.get('validTo') || '');
  const isPublished = formData.get('isPublished') === 'on';

  if (!['WOOLWORTHS', 'PAK_N_SAVE'].includes(store)) throw new Error('Invalid store.');
  if (!title) throw new Error('Title is required.');

  return {
    store,
    title,
    description: description || null,
    image_url: imageUrl || null,
    valid_from: validFrom || null,
    valid_to: validTo || null,
    is_published: isPublished,
  };
}

export async function createOffer(formData) {
  const user = await getCurrentUser();
  const data = parseForm(formData);
  const supabase = await createClient();

  const { error } = await supabase.from('offers').insert({ ...data, created_by: user.id });
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/admin/offers');
  redirect('/admin/offers');
}

export async function updateOffer(id, formData) {
  const data = parseForm(formData);
  const supabase = await createClient();

  const { error } = await supabase.from('offers').update(data).eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/admin/offers');
  redirect('/admin/offers');
}

export async function deleteOffer(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('offers').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/');
  revalidatePath('/admin/offers');
}
