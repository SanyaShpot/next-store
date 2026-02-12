'use client'

import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/hooks/useCart'
import CartItem from '@/components/features/cart/cart-item'
import CartSummary from '@/components/features/cart/cart-summary'

export default function CartPage() {
    const { items, total, count, remove, setQuantity, clear } = useCart()

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                <h1 className="mb-2 text-2xl font-bold">Your cart is empty</h1>
                <p className="mb-6 text-muted-foreground">Browse products and add something you like.</p>
                <Link href="/">
                    <Button>Go to Shop</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="mb-8 text-3xl font-bold">Cart</h1>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    {items.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                            onUpdateQuantity={setQuantity}
                            onRemove={remove}
                        />
                    ))}
                </div>

                <div>
                    <CartSummary count={count} total={total} onClear={clear} />
                </div>
            </div>
        </div>
    )
}
