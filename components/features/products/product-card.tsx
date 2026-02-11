'use client'

import { memo, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/lib/store/services/productsApi'
import { Button } from '@/components/ui/button'
import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '@/lib/hooks/useCart'

interface ProductCardProps {
    product: Product
}

export default memo(function ProductCard({ product }: ProductCardProps) {
    const { add } = useCart()
    const [added, setAdded] = useState(false)

    const handleClick = useCallback(
        (e: React.MouseEvent) => {
            e.preventDefault()
            add(product)
            setAdded(true)
            setTimeout(() => setAdded(false), 1200)
        },
        [add, product]
    )

    return (
        <Link href={`/products/${product.id}`} className="group block">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute top-2 right-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <Button
                        size="icon"
                        variant={added ? 'default' : 'secondary'}
                        onClick={handleClick}
                        className="transition-colors"
                    >
                        {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                    </Button>
                </div>
            </div>
            <div className="mt-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium" title={product.title}>
                        {product.title}
                    </h3>
                    <p className="text-sm capitalize text-muted-foreground">{product.category}</p>
                </div>
                <span className="shrink-0 text-sm font-semibold">${product.price.toFixed(2)}</span>
            </div>
        </Link>
    )
})
