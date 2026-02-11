'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks'
import { logout, selectCurrentUser, selectCurrentEmail, selectIsAuthenticated } from '@/lib/store/features/auth/authSlice'
import { selectCartItems } from '@/lib/store/features/cart/cartSlice'

export function useAuth() {
    const dispatch = useAppDispatch()
    const router = useRouter()
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    const user = useAppSelector(selectCurrentUser)
    const email = useAppSelector(selectCurrentEmail)
    const cartItems = useAppSelector(selectCartItems)

    const signOut = useCallback(() => {
        if (user) {
            localStorage.setItem(`next-store-cart-${user}`, JSON.stringify(cartItems))
        }
        dispatch(logout())
        router.push('/login')
    }, [user, cartItems, dispatch, router])

    return { isAuthenticated, user, email, signOut }
}
