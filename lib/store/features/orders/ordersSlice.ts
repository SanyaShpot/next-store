import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/lib/store/store'
import type { CartItem } from '@/lib/store/features/cart/cartSlice'

export interface Order {
    id: string
    items: CartItem[]
    total: number
    address: string
    date: string
}

interface OrdersState {
    orders: Order[]
}

const initialState: OrdersState = {
    orders: [],
}

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        hydrateOrders(state, action: PayloadAction<Order[]>) {
            state.orders = action.payload
        },
        addOrder(state, action: PayloadAction<Order>) {
            state.orders.unshift(action.payload)
        },
    },
})

export const { hydrateOrders, addOrder } = ordersSlice.actions
export default ordersSlice.reducer

export const selectOrders = (state: RootState) => state.orders.orders
