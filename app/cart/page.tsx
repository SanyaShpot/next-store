'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/hooks/useCart'
import { Button } from '@/components/ui/button'
import { Trash2, Minus, Plus, ArrowLeft, ShoppingBag } from 'lucide-react'

export default function CartPage() {
    const { items, total, remove, setQuantity, clear } = useCart()
    const router = useRouter()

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
                    {items.map(({ id, image, title, category, price, quantity }) => (
                        <div key={id} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                            <Link
                                href={`/products/${id}`}
                                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md border bg-white"
                            >
                                <Image src={image} alt={title} fill className="object-contain p-2" />
                            </Link>

                            <div className="flex flex-1 flex-col justify-between">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <Link href={`/products/${id}`} className="text-sm font-medium hover:underline line-clamp-2">
                                            {title}
                                        </Link>
                                        <p className="text-xs capitalize text-muted-foreground">{category}</p>
                                    </div>
                                    <span className="shrink-0 text-sm font-semibold">
                                        ${(price * quantity).toFixed(2)}
                                    </span>
                                </div>

                                <div className="mt-3 flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-7 w-7"
                                            onClick={() => setQuantity(id, quantity - 1)}
                                        >
                                            <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="w-8 text-center text-sm">{quantity}</span>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-7 w-7"
                                            onClick={() => setQuantity(id, quantity + 1)}
                                        >
                                            <Plus className="h-3 w-3" />
                                        </Button>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-red-500 hover:bg-red-50 hover:text-red-600"
                                        onClick={() => remove(id)}
                                    >
                                        <Trash2 className="mr-1 h-4 w-4" />
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <div className="sticky top-20 rounded-lg border border-border bg-card p-6">
                        <h2 className="mb-4 text-lg font-semibold">Summary</h2>
                        <div className="space-y-2 border-t pt-4">
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Items</span>
                                <span className="font-medium">{items.length}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Total</span>
                                <span className="text-xl font-bold">${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className="mt-6 space-y-3">
                            <Link href="/checkout" className="block">
                                <Button className="w-full" size="lg">
                                    Checkout
                                </Button>
                            </Link>
                            <Link href="/" className="block">
                                <Button variant="outline" className="w-full">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Continue Shopping
                                </Button>
                            </Link>
                            <Button
                                variant="ghost"
                                className="w-full text-red-500 hover:text-red-600"
                                onClick={clear}
                            >
                                Clear Cart
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
