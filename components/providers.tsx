'use client'

import { useRef, useEffect, useState } from 'react'
import { Provider } from 'react-redux'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { setSessionCookie, clearSessionCookie } from '@/lib/cookies'
import { makeStore, AppStore } from '@/lib/store/store'
import { setCredentials, logout } from '@/lib/store/features/auth/authSlice'

export default function StoreProvider({ children }: { children: React.ReactNode }) {
    const storeRef = useRef<AppStore>(null)
    const [ready, setReady] = useState(false)

    if (!storeRef.current) {
        storeRef.current = makeStore()
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            const store = storeRef.current
            if (!store) return

            if (user) {
                store.dispatch(
                    setCredentials({
                        uid: user.uid,
                        displayName: user.displayName,
                        email: user.email,
                    })
                )
                setSessionCookie(user.uid)
            } else {
                store.dispatch(logout())
                clearSessionCookie()
            }

            setReady(true)
        })

        return unsubscribe
    }, [])

    if (!ready) return null

    return <Provider store={storeRef.current}>{children}</Provider>
}
