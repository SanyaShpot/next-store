import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/lib/store/store'

interface AuthState {
    uid: string | null
    displayName: string | null
    email: string | null
    isAuthenticated: boolean
}

const initialState: AuthState = {
    uid: null,
    displayName: null,
    email: null,
    isAuthenticated: false,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials(
            state,
            action: PayloadAction<{ uid: string; displayName: string | null; email: string | null }>
        ) {
            state.uid = action.payload.uid
            state.displayName = action.payload.displayName
            state.email = action.payload.email
            state.isAuthenticated = true
        },
        logout(state) {
            state.uid = null
            state.displayName = null
            state.email = null
            state.isAuthenticated = false
        },
    },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer

export const selectUid = (state: RootState) => state.auth.uid
export const selectCurrentUser = (state: RootState) => state.auth.displayName
export const selectCurrentEmail = (state: RootState) => state.auth.email
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated
