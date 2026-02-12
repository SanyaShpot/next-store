import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/lib/store/store'
import type { Product } from '@/lib/store/services/productsApi'

export interface CartItem extends Product {
    quantity: number
}

interface CartState {
    items: CartItem[]
}

const initialState: CartState = {
    items: [],
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setCartItems(state, action: PayloadAction<CartItem[]>) {
            state.items = action.payload
        },
        addToCart(state, action: PayloadAction<{ product: Product; quantity: number }>) {
            const { product, quantity } = action.payload
            const existing = state.items.find((item) => item.id === product.id)
            if (existing) {
                existing.quantity += quantity
            } else {
                state.items.push({ ...product, quantity })
            }
        },
        removeFromCart(state, action: PayloadAction<number>) {
            state.items = state.items.filter((item) => item.id !== action.payload)
        },
        updateQuantity(state, action: PayloadAction<{ id: number; quantity: number }>) {
            const item = state.items.find((i) => i.id === action.payload.id)
            if (item) {
                item.quantity = action.payload.quantity
            }
        },
        clearCart(state) {
            state.items = []
        },
    },
})

export const { setCartItems, addToCart, removeFromCart, updateQuantity, clearCart } =
    cartSlice.actions
export default cartSlice.reducer

export const selectCartItems = (state: RootState) => state.cart.items
export const selectCartTotal = (state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
export const selectCartCount = (state: RootState) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
