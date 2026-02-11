import { notFound } from 'next/navigation'
import { fetchProducts, fetchProduct } from '@/lib/api'
import ProductDetails from '@/components/features/products/product-details'

export async function generateStaticParams() {
    const products = await fetchProducts()
    return products.map((p) => ({ id: String(p.id) }))
}

interface ProductPageProps {
    params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params

    try {
        const product = await fetchProduct(id)
        return <ProductDetails product={product} />
    } catch {
        notFound()
    }
}
