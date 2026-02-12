'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CartSummaryProps {
    count: number
    total: number
    onClear: () => void
}

export default function CartSummary({ count, total, onClear }: CartSummaryProps) {
    return (
        <div className="sticky top-20 rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold">Summary</h2>
            <div className="space-y-2 border-t pt-4">
                <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Items</span>
                    <span className="font-medium">{count}</span>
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
                    onClick={onClear}
                >
                    Clear Cart
                </Button>
            </div>
        </div>
    )
}
