'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppDispatch } from '@/lib/store/hooks'
import { setCredentials } from '@/lib/store/features/auth/authSlice'
import { loginUser } from '@/lib/store/features/auth/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import AuthLayout from '@/components/features/auth/auth-layout'
import type { AuthResult } from '@/lib/store/features/auth/auth'
import type { SyntheticEvent } from 'react'

export default function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const dispatch = useAppDispatch()
    const router = useRouter()

    const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)

        const result: AuthResult = loginUser(username, password)

        if (!result.success) {
            setError(result.error)
            return
        }

        dispatch(setCredentials({ token: result.token, user: username, email: result.email }))
        router.push('/')
    }

    return (
        <AuthLayout
            title="Sign In"
            subtitle="Enter your credentials to continue"
            footer={{ text: "Don't have an account?", linkText: 'Sign Up', href: '/register' }}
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

                <Button type="submit" className="w-full">Sign In</Button>
            </form>
        </AuthLayout>
    )
}
