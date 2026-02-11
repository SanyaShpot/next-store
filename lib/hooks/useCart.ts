'use client'

import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks'
import {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    selectCartItems,
    selectCartTotal,
    selectCartCount,
} from '@/lib/store/features/cart/cartSlice'
import type { Product } from '@/lib/store/services/productsApi'

export function useCart() {
    const dispatch = useAppDispatch()
    const items = useAppSelector(selectCartItems)
    const total = useAppSelector(selectCartTotal)
    const count = useAppSelector(selectCartCount)

    const add = useCallback(
        (product: Product, quantity = 1) => dispatch(addToCart({ product, quantity })),
        [dispatch]
    )

    const remove = useCallback(
        (id: number) => dispatch(removeFromCart(id)),
        [dispatch]
    )

    const setQuantity = useCallback(
        (id: number, qty: number) => {
            if (qty < 1) {
                dispatch(removeFromCart(id))
            } else {
                dispatch(updateQuantity({ id, quantity: qty }))
            }
        },
        [dispatch]
    )

    const clear = useCallback(() => dispatch(clearCart()), [dispatch])

    return { items, total, count, add, remove, setQuantity, clear }
}
