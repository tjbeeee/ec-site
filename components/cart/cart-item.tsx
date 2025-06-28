"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { CartItemWithProduct } from "@/lib/db/types"
import { formatCurrency } from "@/lib/utils"
import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { useShoppingCart } from "@/contexts/shopping-cart-context"
import Image from "next/image"
import Link from "next/link"

interface CartItemProps {
  item: CartItemWithProduct
}

export function CartItem({ item }: CartItemProps) {
  const { updateItemQuantity, removeItem } = useShoppingCart()
  const { product, quantity } = item

  const handleIncrement = () => {
    if (quantity < product.stock) {
      updateItemQuantity(item.id, quantity + 1)
    }
  }

  const handleDecrement = () => {
    if (quantity > 1) {
      updateItemQuantity(item.id, quantity - 1)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseInt(e.target.value)
    if (!isNaN(value) && value > 0 && value <= product.stock) {
      updateItemQuantity(item.id, value)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center border rounded-lg p-4">
      <div className="flex items-center flex-1">
        <div className="relative w-20 h-20 mr-4">
          <Link href={`/products/${product.id}`}>
            <Image
              src={product.imageUrl || `/placeholder.svg?height=80&width=80&query=${product.name}`}
              alt={product.name}
              fill
              className="object-cover rounded-md"
            />
          </Link>
        </div>
        <div className="flex-1">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-medium hover:underline">{product.name}</h3>
          </Link>
          <p className="text-sm text-muted-foreground mb-2">{formatCurrency(product.price)}</p>
          <p className="text-xs text-muted-foreground">重量: {product.weight}g</p>
        </div>
      </div>

      <div className="flex items-center mt-4 sm:mt-0">
        <div className="flex items-center mr-4">
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleDecrement} disabled={quantity <= 1}>
            <MinusIcon className="h-3 w-3" />
          </Button>
          <Input
            type="number"
            value={quantity}
            onChange={handleChange}
            min={1}
            max={product.stock}
            className="w-12 h-8 mx-1 text-center"
          />
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={handleIncrement}
            disabled={quantity >= product.stock}
          >
            <PlusIcon className="h-3 w-3" />
          </Button>
        </div>

        <div className="flex items-center">
          <p className="font-medium mr-4 w-20 text-right">{formatCurrency(product.price * quantity)}</p>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground"
            onClick={() => removeItem(item.id)}
          >
            <Trash2Icon className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
