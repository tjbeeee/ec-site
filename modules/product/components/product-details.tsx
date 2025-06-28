"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import type { ProductWithReviews } from "../types"
import { formatCurrency } from "@/lib/utils"
import { useState } from "react"
import { useCartContext } from "@/modules/cart/context"
import { ProductImages } from "./product-images"
import { StarRating } from "./star-rating"

interface ProductDetailsProps {
  product: ProductWithReviews
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCartContext()

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    if (!isNaN(value) && value > 0 && value <= product.stock) {
      setQuantity(value)
    }
  }

  const handleAddToCart = () => {
    const imageUrl =
      product.images && product.images.length > 0
        ? product.images[0]
        : `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(product.name)}`

    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: imageUrl,
      quantity,
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <ProductImages images={product.images || []} productName={product.name} />

      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <div className="flex items-center mt-2">
            <StarRating rating={product.averageRating || 0} />
            <span className="ml-2 text-sm text-muted-foreground">
              {product.reviews.length > 0 ? `${product.reviews.length}件のレビュー` : "レビューなし"}
            </span>
          </div>

          <p className="text-2xl font-semibold mt-4">{formatCurrency(Number(product.price))}</p>
        </div>

        <div>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center">
            <span className="w-24 text-sm">在庫状況:</span>
            <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
              {product.stock > 0 ? `残り${product.stock}個` : "在庫切れ"}
            </span>
          </div>

          <div className="flex items-center">
            <span className="w-24 text-sm">重量:</span>
            <span>{product.weight}g</span>
          </div>
        </div>

        {product.stock > 0 && (
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="w-24 text-sm">数量:</span>
              <div className="flex items-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="w-16 text-center mx-2 p-2 border rounded"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => quantity < product.stock && setQuantity(quantity + 1)}
                  disabled={quantity >= product.stock}
                >
                  +
                </Button>
              </div>
            </div>

            <Button onClick={handleAddToCart} className="w-full">
              カートに追加
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
