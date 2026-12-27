import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';

export async function proxy(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const debugCookieNames = request.cookies
    .getAll()
    .map((c) => c.name)
    .filter((n) => n.includes('sb-') || n.includes('auth'))
    .join(',');

  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!user) {
      const res = NextResponse.redirect(new URL('/login?next=/admin', request.url));
      res.headers.set('x-debug-has-user', 'false');
      res.headers.set('x-debug-cookies', debugCookieNames || 'none');
      return res;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();

    if (!profile || (profile.role !== 'ADMIN' && profile.role !== 'SUPERADMIN')) {
      const res = NextResponse.redirect(new URL('/', request.url));
      res.headers.set('x-debug-has-user', 'true');
      res.headers.set('x-debug-user-id', user.id);
      res.headers.set('x-debug-role', profile?.role || 'none');
      res.headers.set(
        'x-debug-profile-error',
        profileError ? `${profileError.code || ''}:${profileError.message || ''}` : 'none'
      );
      return res;
    }
  }

  response.headers.set('x-debug-has-user', user ? 'true' : 'false');
  response.headers.set('x-debug-cookies', debugCookieNames || 'none');
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
