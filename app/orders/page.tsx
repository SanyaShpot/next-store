'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useOrders } from '@/lib/hooks/useOrders'
import { Button } from '@/components/ui/button'
import { ClipboardList, ArrowLeft } from 'lucide-react'

export default function OrdersPage() {
    const { orders } = useOrders()

    if (orders.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <ClipboardList className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                <h1 className="mb-2 text-2xl font-bold">No orders yet</h1>
                <p className="mb-6 text-muted-foreground">Your order history will appear here.</p>
                <Link href="/">
                    <Button>Go to Shop</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold">Order History</h1>

            <div className="space-y-4">
                {orders.map((order) => (
                    <div key={order.id} className="rounded-lg border border-border bg-card p-5">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    {new Date(order.date).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                    })}
                                </p>
                                <p className="text-xs font-mono text-muted-foreground">
                                    ID: {order.id}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-bold">${order.total.toFixed(2)}</p>
                                <p className="text-xs text-muted-foreground">
                                    {order.items.reduce((sum, i) => sum + i.quantity, 0)} item(s)
                                </p>
                            </div>
                        </div>

                        <p className="mb-3 text-sm text-muted-foreground">
                            Shipped to: <span className="text-foreground">{order.address}</span>
                        </p>

                        <div className="space-y-2 border-t border-border pt-3">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex items-center gap-3">
                                    <Link
                                        href={`/products/${item.id}`}
                                        className="relative h-10 w-10 shrink-0 overflow-hidden rounded border bg-white"
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-contain p-1"
                                        />
                                    </Link>
                                    <div className="min-w-0 flex-1">
                                        <Link
                                            href={`/products/${item.id}`}
                                            className="text-sm hover:underline line-clamp-1"
                                        >
                                            {item.title}
                                        </Link>
                                    </div>
                                    <span className="shrink-0 text-sm text-muted-foreground">
                                        ×{item.quantity}
                                    </span>
                                    <span className="shrink-0 text-sm font-medium">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8">
                <Link href="/">
                    <Button variant="outline">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Continue Shopping
                    </Button>
                </Link>
            </div>
        </div>
    )
}
