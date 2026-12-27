'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCurrentUser } from '@/lib/session';

function parseForm(formData) {
  const name = String(formData.get('name') || '').trim();
  const address = String(formData.get('address') || '').trim();
  const description = String(formData.get('description') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const imageUrl = String(formData.get('imageUrl') || '').trim();
  const isPublished = formData.get('isPublished') === 'on';

  if (!name || !address) throw new Error('Name and address are required.');

  return {
    name,
    address,
    description: description || null,
    phone: phone || null,
    image_url: imageUrl || null,
    is_published: isPublished,
  };
}

export async function createRestaurant(formData) {
  const user = await getCurrentUser();
  const data = parseForm(formData);
  const supabase = await createClient();

  const { error } = await supabase
    .from('restaurants')
    .insert({ ...data, created_by: user.id });

  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/admin/restaurants');
  redirect('/admin/restaurants');
}

export async function updateRestaurant(id, formData) {
  const data = parseForm(formData);
  const supabase = await createClient();

  const { error } = await supabase.from('restaurants').update(data).eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/');
  revalidatePath('/admin/restaurants');
  redirect('/admin/restaurants');
}

export async function deleteRestaurant(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('restaurants').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/');
  revalidatePath('/admin/restaurants');
}
