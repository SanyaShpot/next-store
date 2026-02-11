'use client'

import { useRef, useEffect, useState } from 'react'
import { Provider } from 'react-redux'
import { makeStore, AppStore } from '@/lib/store/store'
import { hydrateCart, CartItem } from '@/lib/store/features/cart/cartSlice'
import { hydrateOrders, Order } from '@/lib/store/features/orders/ordersSlice'
import { hydrate as hydrateAuth } from '@/lib/store/features/auth/authSlice'

function getKey(prefix: string, user: string | null): string {
    return user ? `next-store-${prefix}-${user}` : `next-store-${prefix}-guest`
}

function loadFromStorage<T>(key: string, fallback: T): T {
    const saved = localStorage.getItem(key)
    if (!saved) return fallback
    try {
        return JSON.parse(saved)
    } catch {
        localStorage.removeItem(key)
        return fallback
    }
}

function loadUserData(store: AppStore, user: string | null) {
    const cartItems = loadFromStorage<CartItem[]>(getKey('cart', user), [])
    store.dispatch(hydrateCart(cartItems))

    const orders = loadFromStorage<Order[]>(getKey('orders', user), [])
    store.dispatch(hydrateOrders(orders))
}

export default function StoreProvider({ children }: { children: React.ReactNode }) {
    const storeRef = useRef<AppStore>(null)
    const [ready, setReady] = useState(false)

    if (!storeRef.current) {
        storeRef.current = makeStore()
    }

    useEffect(() => {
        const store = storeRef.current
        if (!store) return

        store.dispatch(hydrateAuth())

        const { auth } = store.getState()
        loadUserData(store, auth.user)

        setReady(true)

        let prevUser = auth.user

        const unsubscribe = store.subscribe(() => {
            const state = store.getState()
            const currentUser = state.auth.user

            if (prevUser !== currentUser) {
                localStorage.setItem(getKey('cart', prevUser), JSON.stringify(state.cart.items))
                localStorage.setItem(getKey('orders', prevUser), JSON.stringify(state.orders.orders))
                prevUser = currentUser
                loadUserData(store, currentUser)
                return
            }

            localStorage.setItem(getKey('cart', currentUser), JSON.stringify(state.cart.items))
            localStorage.setItem(getKey('orders', currentUser), JSON.stringify(state.orders.orders))
        })

        return unsubscribe
    }, [])

    if (!ready) return null

    return <Provider store={storeRef.current}>{children}</Provider>
}
