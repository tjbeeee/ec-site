"use client"

import { useCallback, useEffect, useState } from "react"
import type { ProductWithReviews } from "../types"

export function useProduct(id: number) {
  const [product, setProduct] = useState<ProductWithReviews | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true)

      const response = await fetch(`/api/products/${id}`)

      if (!response.ok) {
        throw new Error("商品データの取得に失敗しました")
      }

      const data = await response.json()
      setProduct(data)
    } catch (err) {
      setError(err instanceof Error ? err : new Error("商品データの取得に失敗しました"))
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchProduct()
  }, [fetchProduct])

  return {
    product,
    loading,
    error,
  }
}
