"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useShoppingCart } from "@/contexts/shopping-cart-context"
import type { Product } from "@/contexts/shopping-cart-context"
import { MinusIcon, PlusIcon } from "lucide-react"

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useShoppingCart()
  const [quantity, setQuantity] = useState(1)

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  const handleAddToCart = () => {
    addItem(product, quantity)
    setQuantity(1)
  }

  return (
    <div>
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex items-center border rounded-md">
          <Button
            variant="ghost"
            size="icon"
            onClick={decrementQuantity}
            disabled={quantity <= 1}
            className="h-10 w-10"
          >
            <MinusIcon className="h-4 w-4" />
          </Button>
          <span className="w-10 text-center">{quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={incrementQuantity}
            disabled={quantity >= product.stock}
            className="h-10 w-10"
          >
            <PlusIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Button onClick={handleAddToCart} className="w-full" size="lg" disabled={product.stock <= 0}>
        {product.stock > 0 ? "カートに追加" : "在庫切れ"}
      </Button>
    </div>
  )
}
