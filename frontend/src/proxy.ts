import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ACCESS_TOKEN_COOKIE } from '@/constants/cookies'

const authRoutes = ['/login', '/register']
const publicPrefixes = ['/api/auth/login', '/api/auth/register', '/_next', '/favicon']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasToken = !!request.cookies.get(ACCESS_TOKEN_COOKIE)?.value

  if (publicPrefixes.some((p) => pathname.startsWith(p))) {
    return NextResponse.next()
  }

  if (authRoutes.includes(pathname)) {
    if (hasToken) {
      return NextResponse.redirect(new URL('/', request.url))
    }
    return NextResponse.next()
  }

  if (pathname.startsWith('/api/auth/')) {
    return NextResponse.next()
  }

  if (!hasToken && !pathname.startsWith('/api/')) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
