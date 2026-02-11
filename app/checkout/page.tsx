'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/hooks/useCart'
import { useOrders } from '@/lib/hooks/useOrders'
import { useAuth } from '@/lib/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2, CheckCircle, ArrowLeft } from 'lucide-react'
import type { SyntheticEvent } from 'react'

export default function CheckoutPage() {
    const { items, total, count, clear } = useCart()
    const { placeOrder } = useOrders()
    const { user, email } = useAuth()
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [orderId, setOrderId] = useState<string | null>(null)

    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        const formData = new FormData(e.currentTarget)
        const address = formData.get('address') as string

        await new Promise((r) => setTimeout(r, 1500))

        const order = placeOrder(items, total, address)
        clear()
        setIsSubmitting(false)
        setOrderId(order.id)
    }

    if (orderId) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
                <h1 className="mb-2 text-2xl font-bold">Order Confirmed</h1>
                <p className="mb-1 text-muted-foreground">
                    Thank you for your purchase. Your order has been placed.
                </p>
                <p className="mb-6 text-sm text-muted-foreground">
                    Order ID: <span className="font-mono font-medium text-foreground">{orderId}</span>
                </p>
                <div className="flex items-center justify-center gap-3">
                    <Link href="/orders">
                        <Button variant="outline">View Orders</Button>
                    </Link>
                    <Link href="/">
                        <Button>Back to Shop</Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto max-w-lg px-4 py-8">
            <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>

            <h1 className="mb-8 text-center text-3xl font-bold">Checkout</h1>

            <div className="rounded-lg border border-border bg-card p-6">
                <div className="mb-6 border-b pb-4">
                    <p className="text-lg font-medium">
                        Total: <span className="text-primary">${total.toFixed(2)}</span>
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="fullName" className="text-sm font-medium">Full Name</label>
                        <Input id="fullName" name="fullName" required defaultValue={user || ''} />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                        <Input
                            id="email"
                            type="email"
                            value={email || ''}
                            readOnly
                            className="bg-muted cursor-not-allowed"
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="address" className="text-sm font-medium">Address</label>
                        <Input id="address" name="address" required />
                    </div>

                    <Button type="submit" className="mt-4 w-full" disabled={isSubmitting || count === 0}>
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Processing…
                            </>
                        ) : (
                            'Confirm Order'
                        )}
                    </Button>
                </form>
            </div>
        </div>
    )
}
