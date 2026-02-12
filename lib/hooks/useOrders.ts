'use client'

import { useCallback, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks'
import { selectUid } from '@/lib/store/features/auth/authSlice'
import { setOrders, addOrder, selectOrders } from '@/lib/store/features/orders/ordersSlice'
import { useGetOrdersQuery, useAddOrderMutation } from '@/lib/store/services/firestoreApi'
import type { Order } from '@/lib/store/features/orders/ordersSlice'
import type { CartItem } from '@/lib/store/features/cart/cartSlice'

export function useOrders() {
    const dispatch = useAppDispatch()
    const uid = useAppSelector(selectUid)
    const orders = useAppSelector(selectOrders)

    const { data: firestoreOrders } = useGetOrdersQuery(uid!, { skip: !uid })
    const [createOrder] = useAddOrderMutation()

    useEffect(() => {
        if (firestoreOrders) {
            dispatch(setOrders(firestoreOrders))
        }
    }, [firestoreOrders, dispatch])

    const placeOrder = useCallback(
        async (items: CartItem[], total: number, address: string): Promise<Order> => {
            const orderData = {
                items,
                total,
                address,
                date: new Date().toISOString(),
            }

            const result = await createOrder({ uid: uid!, order: orderData }).unwrap()
            dispatch(addOrder(result))
            return result
        },
        [uid, createOrder, dispatch]
    )

    return { orders, placeOrder }
}
