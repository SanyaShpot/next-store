'use client'

import { useCallback, useEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks'
import { selectUid } from '@/lib/store/features/auth/authSlice'
import {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    setCartItems,
    selectCartItems,
    selectCartTotal,
    selectCartCount,
    type CartItem,
} from '@/lib/store/features/cart/cartSlice'
import { useGetCartQuery, useSetCartMutation } from '@/lib/store/services/firestoreApi'
import type { Product } from '@/lib/store/services/productsApi'

export function useCart() {
    const dispatch = useAppDispatch()
    const uid = useAppSelector(selectUid)
    const items = useAppSelector(selectCartItems)
    const total = useAppSelector(selectCartTotal)
    const count = useAppSelector(selectCartCount)

    const { data: firestoreCart } = useGetCartQuery(uid!, { skip: !uid })
    const [syncCart] = useSetCartMutation()

    const hydrated = useRef(false)

    useEffect(() => {
        if (firestoreCart && !hydrated.current) {
            dispatch(setCartItems(firestoreCart))
            hydrated.current = true
        }
    }, [firestoreCart, dispatch])

    useEffect(() => {
        hydrated.current = false
    }, [uid])

    const persistCart = useCallback(
        (updatedItems: CartItem[]) => {
            if (uid) {
                syncCart({ uid, items: updatedItems })
            }
        },
        [uid, syncCart]
    )

    const add = useCallback(
        (product: Product, quantity = 1) => {
            dispatch(addToCart({ product, quantity }))
            const exists = items.some((i) => i.id === product.id)
            const updated = exists
                ? items.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i))
                : [...items, { ...product, quantity }]
            persistCart(updated)
        },
        [dispatch, items, persistCart]
    )

    const remove = useCallback(
        (id: number) => {
            dispatch(removeFromCart(id))
            persistCart(items.filter((i) => i.id !== id))
        },
        [dispatch, items, persistCart]
    )

    const setQuantity = useCallback(
        (id: number, qty: number) => {
            if (qty < 1) {
                dispatch(removeFromCart(id))
                persistCart(items.filter((i) => i.id !== id))
            } else {
                dispatch(updateQuantity({ id, quantity: qty }))
                persistCart(items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)))
            }
        },
        [dispatch, items, persistCart]
    )

    const clear = useCallback(() => {
        dispatch(clearCart())
        persistCart([])
    }, [dispatch, persistCart])

    return { items, total, count, add, remove, setQuantity, clear }
}
