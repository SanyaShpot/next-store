'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword, AuthError } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { setSessionCookie } from '@/lib/cookies'
import { useAppDispatch } from '@/lib/store/hooks'
import { setCredentials } from '@/lib/store/features/auth/authSlice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import AuthLayout from '@/components/features/auth/auth-layout'
import type { SyntheticEvent } from 'react'

const ERROR_MESSAGES: Record<string, string> = {
    'auth/invalid-credential': 'Invalid email or password',
    'auth/user-not-found': 'No account found with this email',
    'auth/wrong-password': 'Incorrect password',
    'auth/too-many-requests': 'Too many attempts. Please try again later',
    'auth/invalid-email': 'Invalid email address',
}

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const dispatch = useAppDispatch()
    const router = useRouter()

    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        try {
            const { user } = await signInWithEmailAndPassword(auth, email, password)

            setSessionCookie(user.uid)
            dispatch(
                setCredentials({
                    uid: user.uid,
                    displayName: user.displayName,
                    email: user.email,
                })
            )
            router.push('/')
        } catch (err) {
            const code = (err as AuthError).code
            setError(ERROR_MESSAGES[code] || 'Failed to sign in')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout
            title="Sign In"
            subtitle="Enter your credentials to continue"
            footer={{ text: "Don't have an account?", linkText: 'Sign Up', href: '/register' }}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                    <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-medium">Password</label>
                    <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                    />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Signing in…' : 'Sign In'}
                </Button>
            </form>
        </AuthLayout>
    )
}
