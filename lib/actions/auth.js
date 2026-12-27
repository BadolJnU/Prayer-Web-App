'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

const studyLevels = ['UNDERGRADUATE', 'POSTGRADUATE', 'PHD', 'STAFF', 'OTHER'];

export async function signupAction(_prevState, formData) {
  const name = String(formData.get('name') || '').trim();
  const department = String(formData.get('department') || '').trim();
  const isOutside = formData.get('isOutside') === 'on';
  const studyLevel = String(formData.get('studyLevel') || 'OTHER');
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const contact = String(formData.get('contact') || '').trim();
  const password = String(formData.get('password') || '');

  if (name.length < 2) return { error: 'Name is too short.' };
  if (!department) return { error: "Please enter a department or 'Outside'." };
  if (!studyLevels.includes(studyLevel)) return { error: 'Invalid study level.' };
  if (!email.includes('@')) return { error: 'Enter a valid email.' };
  if (contact.length < 6) return { error: 'Enter a valid contact number.' };
  if (password.length < 8) return { error: 'Password must be at least 8 characters.' };

  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        department,
        is_outside: isOutside,
        study_level: studyLevel,
        contact,
      },
    },
  });

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}

export async function loginAction(_prevState, formData) {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');
  const next = String(formData.get('next') || '/');

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: 'Invalid email or password, or your email is not yet confirmed.' };
  }

  redirect(next);
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}
