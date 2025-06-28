"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useShoppingCart } from "@/contexts/shopping-cart-context"
import { formatCurrency } from "@/lib/utils"
import Link from "next/link"

interface CartSummaryProps {
  shippingCost: number
}

export function CartSummary({ shippingCost }: CartSummaryProps) {
  const { totalPrice, totalItems } = useShoppingCart()
  const finalTotal = totalPrice + shippingCost

  return (
    <Card>
      <CardHeader>
        <CardTitle>注文概要</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span>小計 ({totalItems}点)</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span>配送料</span>
            <span>{formatCurrency(shippingCost)}</span>
          </div>
          <Separator className="my-4" />
          <div className="flex justify-between font-bold">
            <span>合計</span>
            <span>{formatCurrency(finalTotal)}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href="/checkout">レジに進む</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
