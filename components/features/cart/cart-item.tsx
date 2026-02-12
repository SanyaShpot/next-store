'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { CartItem as CartItemType } from '@/lib/store/features/cart/cartSlice'

interface CartItemProps {
    item: CartItemType
    onUpdateQuantity: (id: number, quantity: number) => void
    onRemove: (id: number) => void
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
    const { id, image, title, category, price, quantity } = item

    return (
        <div className="flex gap-4 rounded-lg border border-border bg-card p-4">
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
                            onClick={() => onUpdateQuantity(id, quantity - 1)}
                            disabled={quantity <= 1}
                        >
                            <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{quantity}</span>
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => onUpdateQuantity(id, quantity + 1)}
                        >
                            <Plus className="h-3 w-3" />
                        </Button>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:bg-red-50 hover:text-red-600"
                        onClick={() => onRemove(id)}
                    >
                        <Trash2 className="mr-1 h-4 w-4" />
                        Remove
                    </Button>
                </div>
            </div>
        </div>
    )
}
