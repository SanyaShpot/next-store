'use client'

import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks'
import { addOrder, selectOrders } from '@/lib/store/features/orders/ordersSlice'
import type { Order } from '@/lib/store/features/orders/ordersSlice'
import type { CartItem } from '@/lib/store/features/cart/cartSlice'

export function useOrders() {
    const dispatch = useAppDispatch()
    const orders = useAppSelector(selectOrders)

    const placeOrder = useCallback(
        (items: CartItem[], total: number, address: string): Order => {
            const order: Order = {
                id: crypto.randomUUID().slice(0, 8),
                items,
                total,
                address,
                date: new Date().toISOString(),
            }
            dispatch(addOrder(order))
            return order
        },
        [dispatch]
    )

    return { orders, placeOrder }
}
