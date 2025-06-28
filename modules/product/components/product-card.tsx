"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import type { Product } from "../types"
import Image from "next/image"
import Link from "next/link"
import { formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useCartContext } from "@/modules/cart/context"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartContext()

  // 商品画像のURLを取得（最初の画像または代替画像）
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : `/placeholder.svg?height=300&width=300&query=${encodeURIComponent(product.name)}`

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: imageUrl,
      quantity: 1,
    })
  }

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
      </Link>
      <CardContent className="flex-grow p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-medium text-lg hover:underline line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{product.description}</p>
        <p className="font-semibold text-lg mt-2">{formatCurrency(Number(product.price))}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} className="w-full" disabled={product.stock <= 0}>
          {product.stock > 0 ? "カートに追加" : "在庫切れ"}
        </Button>
      </CardFooter>
    </Card>
  )
}
