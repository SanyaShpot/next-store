'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, LogOut, Store, User, ClipboardList } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/hooks/useAuth'
import { useCart } from '@/lib/hooks/useCart'
import ThemeToggle from '@/components/shared/theme-toggle'

export default function Navbar() {
    const [mounted, setMounted] = useState(false)
    const { isAuthenticated, user, signOut } = useAuth()
    const { count } = useCart()

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted || !isAuthenticated) return null

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 items-center px-4">
                <Link href="/" className="flex items-center gap-2 font-bold text-lg">
                    <Store className="h-5 w-5" />
                    NextStore
                </Link>

                <nav className="ml-auto flex items-center gap-1">
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted-foreground mr-2">
                        <User className="h-4 w-4" />
                        {user}
                    </span>

                    <ThemeToggle />

                    <Link href="/orders">
                        <Button variant="ghost" size="icon" title="Orders">
                            <ClipboardList className="h-5 w-5" />
                        </Button>
                    </Link>

                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingCart className="h-5 w-5" />
                            {count > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                    {count}
                                </span>
                            )}
                        </Button>
                    </Link>

                    <Button variant="ghost" size="icon" onClick={signOut} title="Sign out">
                        <LogOut className="h-5 w-5" />
                    </Button>
                </nav>
            </div>
        </header>
    )
}
