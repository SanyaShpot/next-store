import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface Product {
    id: number
    title: string
    price: number
    description: string
    category: string
    image: string
    rating: {
        rate: number
        count: number
    }
}

export const productsApi = createApi({
    reducerPath: 'productsApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com/' }),
    endpoints: (builder) => ({
        getProducts: builder.query<Product[], string | void>({
            query: (category) => (category ? `products/category/${category}` : 'products'),
        }),
        getProductById: builder.query<Product, string>({
            query: (id) => `products/${id}`,
        }),
        getCategories: builder.query<string[], void>({
            query: () => 'products/categories',
        }),
    }),
})

export const { useGetProductsQuery, useGetProductByIdQuery, useGetCategoriesQuery } = productsApi
