'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { clearSessionCookie } from '@/lib/cookies'
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks'
import { logout, selectCurrentUser, selectCurrentEmail, selectIsAuthenticated } from '@/lib/store/features/auth/authSlice'

export function useAuth() {
    const dispatch = useAppDispatch()
    const router = useRouter()
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    const user = useAppSelector(selectCurrentUser)
    const email = useAppSelector(selectCurrentEmail)

    const handleSignOut = useCallback(async () => {
        clearSessionCookie()
        await signOut(auth)
        dispatch(logout())
        router.push('/login')
    }, [dispatch, router])

    return { isAuthenticated, user, email, signOut: handleSignOut }
}
