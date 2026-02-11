'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppDispatch } from '@/lib/store/hooks'
import { setCredentials } from '@/lib/store/features/auth/authSlice'
import { registerUser } from '@/lib/store/features/auth/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import AuthLayout from '@/components/features/auth/auth-layout'
import type { AuthResult } from '@/lib/store/features/auth/auth'
import type { SyntheticEvent } from 'react'

export default function RegisterPage() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const dispatch = useAppDispatch()
    const router = useRouter()

    const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)

        const result: AuthResult = registerUser(username, email, password)

        if (!result.success) {
            setError(result.error)
            return
        }

        dispatch(setCredentials({ token: result.token, user: username, email: result.email }))
        router.push('/')
    }

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Fill in the details to get started"
            footer={{ text: 'Already have an account?', linkText: 'Sign In', href: '/login' }}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label htmlFor="username" className="text-sm font-medium">Username</label>
                    <Input
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        autoComplete="username"
                    />
                </div>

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
                        minLength={6}
                        autoComplete="new-password"
                    />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button type="submit" className="w-full">Sign Up</Button>
            </form>
        </AuthLayout>
    )
}
