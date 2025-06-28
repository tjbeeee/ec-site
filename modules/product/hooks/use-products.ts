"use client"

import { useCallback, useEffect, useState } from "react"
import type { Product } from "../types"

export function useProducts({
  categoryId,
  search,
  sort = "newest",
  page = 1,
  limit = 12,
}: {
  categoryId?: number
  search?: string
  sort?: "newest" | "price_asc" | "price_desc" | "name_asc"
  page?: number
  limit?: number
} = {}) {
  const [products, setProducts] = useState<Product[]>([])
  const [totalProducts, setTotalProducts] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)

      // URLパラメータを構築
      const params = new URLSearchParams()
      if (categoryId) params.append("categoryId", categoryId.toString())
      if (search) params.append("search", search)
      if (sort) params.append("sort", sort)
      if (page) params.append("page", page.toString())
      if (limit) params.append("limit", limit.toString())

      // 商品データを取得
      const response = await fetch(`/api/products?${params.toString()}`)

      if (!response.ok) {
        throw new Error("商品データの取得に失敗しました")
      }

      const data = await response.json()
      setProducts(data.products)
      setTotalProducts(data.total)
    } catch (err) {
      setError(err instanceof Error ? err : new Error("商品データの取得に失敗しました"))
    } finally {
      setLoading(false)
    }
  }, [categoryId, search, sort, page, limit])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  return {
    products,
    totalProducts,
    loading,
    error,
    totalPages: Math.ceil(totalProducts / limit),
    currentPage: page,
  }
}
