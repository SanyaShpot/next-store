'use client'

import { Suspense, useMemo } from 'react'
import { useGetProductsQuery, useGetCategoriesQuery } from '@/lib/store/services/productsApi'
import ProductCard from '@/components/features/products/product-card'
import CategoryFilter from '@/components/features/products/category-filter'
import SortSelect from '@/components/features/products/sort-select'
import Pagination from '@/components/shared/pagination'
import Spinner from '@/components/ui/spinner'
import { useQueryParams } from '@/lib/hooks/useQueryParams'

type SortOption = 'default' | 'price-asc' | 'price-desc'

const PER_PAGE = 8

function ProductsContent() {
  const { get, set } = useQueryParams()

  const currentPage = Number(get('page', '1'))
  const activeCategory = get('category')
  const activeSort = get('sort', 'default') as SortOption

  const { data: products, isLoading, error } = useGetProductsQuery(activeCategory || undefined)
  const { data: categories } = useGetCategoriesQuery()

  const sorted = useMemo(() => {
    if (!products) return []
    const copy = [...products]
    if (activeSort === 'price-asc') copy.sort((a, b) => a.price - b.price)
    if (activeSort === 'price-desc') copy.sort((a, b) => b.price - a.price)
    return copy
  }, [products, activeSort])

  const totalPages = Math.ceil(sorted.length / PER_PAGE)
  const visible = sorted.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  if (isLoading) return <Spinner />

  if (error) {
    return (
      <div className="py-20 text-center text-red-500">
        Failed to load products. Please try again later.
      </div>
    )
  }

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryFilter
          categories={categories || []}
          active={activeCategory}
          onChange={(cat) => set('category', cat)}
        />
        <SortSelect
          value={activeSort}
          onChange={(val) => set('sort', val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => set('page', String(page), false)}
      />
    </>
  )
}

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Products</h1>
      <Suspense fallback={<Spinner />}>
        <ProductsContent />
      </Suspense>
    </div>
  )
}
