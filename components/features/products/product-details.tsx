'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '@/lib/hooks/useCart'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Star, ArrowLeft, Minus, Plus, Check } from 'lucide-react'
import type { Product } from '@/lib/store/services/productsApi'

interface ProductDetailsProps {
    product: Product
}

export default function ProductDetails({ product }: ProductDetailsProps) {
    const router = useRouter()
    const { add } = useCart()
    const [quantity, setQuantity] = useState(1)
    const [added, setAdded] = useState(false)

    const handleAddToCart = () => {
        add(product, quantity)
        setQuantity(1)
        setAdded(true)
        setTimeout(() => setAdded(false), 1200)
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Button variant="ghost" size="sm" onClick={() => router.push('/')} className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
            </Button>

            <div className="grid gap-10 md:grid-cols-2">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 p-8 dark:bg-gray-800">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <p className="text-sm capitalize text-muted-foreground">{product.category}</p>
                    <h1 className="text-2xl font-bold lg:text-3xl">{product.title}</h1>

                    <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating.rate}</span>
                        <span className="text-sm text-muted-foreground">
                            ({product.rating.count} reviews)
                        </span>
                    </div>

                    <p className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</p>
                    <p className="leading-relaxed text-muted-foreground">{product.description}</p>

                    <div className="mt-auto flex items-center gap-3 pt-4">
                        <div className="flex items-center rounded-md border border-input">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-10 w-10 rounded-r-none"
                                disabled={quantity <= 1}
                                onClick={() => setQuantity((q) => q - 1)}
                            >
                                <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-10 w-10 rounded-l-none"
                                onClick={() => setQuantity((q) => q + 1)}
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>

                        <Button
                            size="lg"
                            className="flex-1"
                            variant={added ? 'secondary' : 'default'}
                            onClick={handleAddToCart}
                        >
                            {added ? (
                                <>
                                    <Check className="mr-2 h-4 w-4" />
                                    Added
                                </>
                            ) : (
                                <>
                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                    Add to Cart
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
