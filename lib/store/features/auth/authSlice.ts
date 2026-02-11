import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/lib/store/store'

interface AuthState {
    token: string | null
    user: string | null
    email: string | null
    isAuthenticated: boolean
}

const initialState: AuthState = {
    token: null,
    user: null,
    email: null,
    isAuthenticated: false,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        hydrate(state) {
            if (typeof window === 'undefined') return
            const token = localStorage.getItem('token')
            const user = localStorage.getItem('user')
            const email = localStorage.getItem('email')
            state.token = token
            state.user = user
            state.email = email
            state.isAuthenticated = !!token
        },
        setCredentials(state, action: PayloadAction<{ token: string; user: string; email: string }>) {
            const { token, user, email } = action.payload
            state.token = token
            state.user = user
            state.email = email
            state.isAuthenticated = true
            localStorage.setItem('token', token)
            localStorage.setItem('user', user)
            localStorage.setItem('email', email)
            document.cookie = `token=${token}; path=/; max-age=86400`
        },
        logout(state) {
            state.token = null
            state.user = null
            state.email = null
            state.isAuthenticated = false
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            localStorage.removeItem('email')
            document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'
        },
    },
})

export const { hydrate, setCredentials, logout } = authSlice.actions
export default authSlice.reducer

export const selectCurrentUser = (state: RootState) => state.auth.user
export const selectCurrentEmail = (state: RootState) => state.auth.email
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated
