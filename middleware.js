import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export function middleware(req) {
  const token = req.headers.get('x-auth-token');
  const path = req.nextUrl.pathname;

  if (!token && (
    path.startsWith('/guru') || 
    path.startsWith('/admin') || 
    path === '/pengajuan' 
  )) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (token) {
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      const role = payload.role;

      if (role === 'siswa' && (path.startsWith('/guru') || path.startsWith('/admin'))) {
        return NextResponse.redirect(new URL('/', req.url));
      }
      if (role === 'guru' && (path === '/' || path === '/login')) {
        return NextResponse.redirect(new URL('/guru', req.url));
      }
      if (role === 'admin' && (path === '/' || path.startsWith('/guru') || path === '/login')) {
        return NextResponse.redirect(new URL('/admin', req.url));
      }

    } catch (err) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/guru/:path*', '/admin/:path*'],
};