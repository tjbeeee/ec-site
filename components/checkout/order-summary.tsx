import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { CartItemWithProduct } from "@/lib/db/types"
import { formatCurrency } from "@/lib/utils"
import Image from "next/image"

interface OrderSummaryProps {
  items: CartItemWithProduct[]
  shippingCost: number
  totalPrice: number
}

export function OrderSummary({ items, shippingCost, totalPrice }: OrderSummaryProps) {
  const finalTotal = totalPrice + shippingCost

  return (
    <Card>
      <CardHeader>
        <CardTitle>注文内容</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-center space-x-4">
              <div className="relative w-12 h-12 overflow-hidden rounded">
                <Image
                  src={item.product.imageUrl || `/placeholder.svg?height=48&width=48&query=${item.product.name}`}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.product.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatCurrency(item.product.price)} × {item.quantity}
                </p>
              </div>
              <div className="text-sm font-medium">{formatCurrency(item.product.price * item.quantity)}</div>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        <div className="space-y-1.5">
          <div className="flex justify-between text-sm">
            <span>小計</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>配送料</span>
            <span>{formatCurrency(shippingCost)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-bold">
            <span>合計</span>
            <span>{formatCurrency(finalTotal)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
