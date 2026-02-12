import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { doc, getDoc, setDoc, collection, getDocs, addDoc, query, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { CartItem } from '@/lib/store/features/cart/cartSlice'
import type { Order } from '@/lib/store/features/orders/ordersSlice'

export const firestoreApi = createApi({
    reducerPath: 'firestoreApi',
    baseQuery: fakeBaseQuery(),
    tagTypes: ['Cart', 'Orders'],
    endpoints: (builder) => ({
        getCart: builder.query<CartItem[], string>({
            queryFn: async (uid) => {
                try {
                    const snap = await getDoc(doc(db, 'users', uid))
                    const cart = snap.exists() ? (snap.data().cart as CartItem[]) ?? [] : []
                    return { data: cart }
                } catch (error) {
                    return { error: { message: (error as Error).message } }
                }
            },
            providesTags: ['Cart'],
        }),

        setCart: builder.mutation<null, { uid: string; items: CartItem[] }>({
            queryFn: async ({ uid, items }) => {
                try {
                    await setDoc(doc(db, 'users', uid), { cart: items }, { merge: true })
                    return { data: null }
                } catch (error) {
                    return { error: { message: (error as Error).message } }
                }
            },
            invalidatesTags: ['Cart'],
        }),

        getOrders: builder.query<Order[], string>({
            queryFn: async (uid) => {
                try {
                    const q = query(collection(db, 'users', uid, 'orders'), orderBy('date', 'desc'))
                    const snap = await getDocs(q)
                    const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Order)
                    return { data: orders }
                } catch (error) {
                    return { error: { message: (error as Error).message } }
                }
            },
            providesTags: ['Orders'],
        }),

        addOrder: builder.mutation<Order, { uid: string; order: Omit<Order, 'id'> }>({
            queryFn: async ({ uid, order }) => {
                try {
                    const ref = await addDoc(collection(db, 'users', uid, 'orders'), order)
                    await setDoc(doc(db, 'users', uid), { cart: [] }, { merge: true })
                    return { data: { id: ref.id, ...order } }
                } catch (error) {
                    return { error: { message: (error as Error).message } }
                }
            },
            invalidatesTags: ['Cart', 'Orders'],
        }),
    }),
})

export const { useGetCartQuery, useSetCartMutation, useGetOrdersQuery, useAddOrderMutation } =
    firestoreApi
