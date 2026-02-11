import { configureStore } from '@reduxjs/toolkit'
import { productsApi } from './services/productsApi'
import authReducer from './features/auth/authSlice'
import cartReducer from './features/cart/cartSlice'
import ordersReducer from './features/orders/ordersSlice'

export const makeStore = () =>
    configureStore({
        reducer: {
            [productsApi.reducerPath]: productsApi.reducer,
            auth: authReducer,
            cart: cartReducer,
            orders: ordersReducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(productsApi.middleware),
    })

export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
