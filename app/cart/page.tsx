"use client"

import { useShoppingCart } from "@/contexts/shopping-cart-context"
import { Button } from "@/components/ui/button"
import { CartItem } from "@/components/cart/cart-item"
import { CartSummary } from "@/components/cart/cart-summary"
import { useEffect, useState } from "react"
import { calculateShipping } from "@/lib/shipping"
import { CountrySelector } from "@/components/cart/country-selector"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"

export default function CartPage() {
  const { items, isEmpty, totalItems } = useShoppingCart()
  const [country, setCountry] = useState("JP")
  const [shippingCost, setShippingCost] = useState(0)
  const [totalWeight, setTotalWeight] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const weight = items.reduce((total, item) => total + (item.product.weight || 0) * item.quantity, 0)
    setTotalWeight(weight)
    calculateShipping(weight, country).then(setShippingCost)
  }, [items, country])

  if (!mounted) return null

  if (isEmpty) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold mb-4">カートが空です</h1>
        <p className="mb-8 text-muted-foreground">商品を追加してください</p>
        <Link href="/products">
          <Button>ショッピングを続ける</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">ショッピングカート ({totalItems}点)</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4">配送先</h2>
            <CountrySelector value={country} onChange={setCountry} />
            <p className="mt-2 text-sm text-muted-foreground">総重量: {totalWeight}g</p>
          </div>
        </div>

        <div>
          <CartSummary shippingCost={shippingCost} />
        </div>
      </div>
    </div>
  )
}
