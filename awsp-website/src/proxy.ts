import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Route protection for /admin (Brief 000d, SEC-03). Every /admin path except
// exactly /admin/login, and every /api/admin route, needs a signed-in session.
// The /api/admin routes also check the session themselves (second layer).
// /api/auth/* is not matched.

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === '/admin/login') return NextResponse.next();

  // Without NEXTAUTH_SECRET no session can be verified, so access is refused.
  const secret = process.env.NEXTAUTH_SECRET?.trim();
  const token = secret ? await getToken({ req, secret }) : null;
  if (token) return NextResponse.next();

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.redirect(new URL('/admin/login', req.url));
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'],
};
