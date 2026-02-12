'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAppSelector } from '@/lib/store/hooks'
import { selectIsAuthenticated } from '@/lib/store/features/auth/authSlice'

const PUBLIC_PATHS = ['/login', '/register']

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    const pathname = usePathname()
    const router = useRouter()

    const isPublicPath = PUBLIC_PATHS.includes(pathname)

    useEffect(() => {
        if (!isAuthenticated && !isPublicPath) {
            router.replace('/login')
        }

        if (isAuthenticated && isPublicPath) {
            router.replace('/')
        }
    }, [isAuthenticated, isPublicPath, router])

    if (!isAuthenticated && !isPublicPath) return null
    if (isAuthenticated && isPublicPath) return null

    return <>{children}</>
}
