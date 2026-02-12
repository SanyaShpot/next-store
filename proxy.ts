import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_ROUTES = ['/login', '/register']

export function proxy(request: NextRequest) {
    const session = request.cookies.get('firebase-session')?.value
    const { pathname } = request.nextUrl

    const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route))

    if (!isPublicRoute && !session) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    if (isPublicRoute && session) {
        return NextResponse.redirect(new URL('/', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
