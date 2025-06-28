"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { formatCurrency } from "@/lib/utils"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useShoppingCart } from "@/contexts/shopping-cart-context"
import type { Product } from "@/contexts/shopping-cart-context"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useShoppingCart()
  const [imageError, setImageError] = useState(false)

  // 画像URLの処理
  const imageUrl = product.image_url || `/api/images/${encodeURIComponent(product.name)}`

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <Link href={`/products/${product.id}`} className="relative aspect-square overflow-hidden">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform hover:scale-105"
          priority={false}
        />
        {product.featured && (
          <div className="absolute top-2 left-2 bg-primary px-2 py-1 text-xs text-primary-foreground rounded">
            おすすめ
          </div>
        )}
      </Link>
      <CardContent className="flex-grow p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-medium text-lg hover:underline line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{product.description}</p>
        <p className="font-semibold text-lg mt-2">{formatCurrency(product.price)}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={() => addItem(product, 1)} className="w-full" disabled={product.stock <= 0}>
          {product.stock > 0 ? "カートに追加" : "在庫切れ"}
        </Button>
      </CardFooter>
    </Card>
  )
}
