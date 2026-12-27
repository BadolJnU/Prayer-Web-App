'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCurrentUser } from '@/lib/session';

function parseEventForm(formData) {
  const title = String(formData.get('title') || '').trim();
  const description = String(formData.get('description') || '').trim();
  const place = String(formData.get('place') || '').trim();
  const startTime = String(formData.get('startTime') || '');
  const endTime = String(formData.get('endTime') || '');
  const isPublished = formData.get('isPublished') === 'on';

  if (!title || !description || !place || !startTime) {
    throw new Error('Please fill in all required fields.');
  }

  return {
    title,
    description,
    place,
    start_time: new Date(startTime).toISOString(),
    end_time: endTime ? new Date(endTime).toISOString() : null,
    is_published: isPublished,
  };
}

export async function createEvent(formData) {
  const user = await getCurrentUser();
  const data = parseEventForm(formData);
  const supabase = await createClient();

  const { error } = await supabase
    .from('events')
    .insert({ ...data, created_by: user.id });

  if (error) throw new Error(error.message);

  revalidatePath('/events');
  revalidatePath('/admin/events');
  redirect('/admin/events');
}

export async function updateEvent(id, formData) {
  const data = parseEventForm(formData);
  const supabase = await createClient();

  const { error } = await supabase.from('events').update(data).eq('id', id);
  if (error) throw new Error(error.message);

  revalidatePath('/events');
  revalidatePath('/admin/events');
  redirect('/admin/events');
}

export async function deleteEvent(id) {
  const supabase = await createClient();
  const { error } = await supabase.from('events').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/events');
  revalidatePath('/admin/events');
}
