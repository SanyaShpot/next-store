'use client'

import { useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

export function useQueryParams() {
    const searchParams = useSearchParams()
    const router = useRouter()

    const get = useCallback(
        (key: string, fallback = '') => searchParams.get(key) || fallback,
        [searchParams]
    )

    const set = useCallback(
        (key: string, value: string, resetPage = true) => {
            const params = new URLSearchParams(searchParams.toString())
            if (value) {
                params.set(key, value)
            } else {
                params.delete(key)
            }
            if (resetPage && key !== 'page') params.set('page', '1')
            router.push(`/?${params.toString()}`)
        },
        [searchParams, router]
    )

    return { get, set }
}
