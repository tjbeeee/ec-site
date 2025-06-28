"use client"

import { useShoppingCart } from "@/contexts/shopping-cart-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { CheckoutForm } from "@/components/checkout/checkout-form"
import { OrderSummary } from "@/components/checkout/order-summary"
import { calculateShipping } from "@/lib/shipping"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CheckoutPage() {
  const { items, isEmpty, totalPrice } = useShoppingCart()
  const router = useRouter()
  const { data: session, status } = useSession()
  const [shippingCost, setShippingCost] = useState(0)
  const [country, setCountry] = useState("JP")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // カートが空の場合はリダイレクト
    if (isEmpty) {
      router.push("/cart")
      return
    }

    // 配送料を計算
    const weight = items.reduce((total, item) => total + (item.product.weight || 0) * item.quantity, 0)
    calculateShipping(weight, country).then(setShippingCost)
  }, [items, isEmpty, router, country])

  // 未認証の場合はログインを促す
  if (mounted && status === "unauthenticated") {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">ログインが必要です</h1>
        <p className="mb-8 text-muted-foreground">チェックアウトを続けるにはログインしてください</p>
        <Link href={`/api/auth/signin?callbackUrl=${encodeURIComponent("/checkout")}`}>
          <Button>ログイン</Button>
        </Link>
      </div>
    )
  }

  if (!mounted || status === "loading") {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>読み込み中...</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">チェックアウト</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <CheckoutForm user={session?.user} country={country} setCountry={setCountry} />
        </div>

        <div>
          <OrderSummary items={items} shippingCost={shippingCost} totalPrice={totalPrice} />
        </div>
      </div>
    </div>
  )
}
