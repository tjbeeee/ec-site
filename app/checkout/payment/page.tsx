"use client"

import { useEffect, useState } from "react"
import { useShoppingCart } from "@/contexts/shopping-cart-context"
import { useRouter, useSearchParams } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PaymentMethod } from "@/components/checkout/payment-method"
import { OrderSummary } from "@/components/checkout/order-summary"
import { createOrder } from "@/lib/actions/order"
import { toast } from "@/hooks/use-toast"

export default function PaymentPage() {
  const { items, totalPrice, clearCart } = useShoppingCart()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: session, status } = useSession()
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedMethod, setSelectedMethod] = useState<string>("paypay")
  const [shippingCost, setShippingCost] = useState(0)
  const [mounted, setMounted] = useState(false)

  // 配送先情報
  const shippingAddress = searchParams.get("address")
  const country = searchParams.get("country") || "JP"

  useEffect(() => {
    setMounted(true)

    // カートが空または配送先情報がない場合はリダイレクト
    if (items.length === 0) {
      router.push("/cart")
      return
    }

    if (!shippingAddress) {
      router.push("/checkout")
      return
    }

    // 配送料を取得
    const weight = items.reduce((total, item) => total + (item.product.weight || 0) * item.quantity, 0)
    import("@/lib/shipping").then(({ calculateShipping }) => {
      calculateShipping(weight, country).then(setShippingCost)
    })
  }, [items, router, shippingAddress, country])

  // 未認証の場合はリダイレクト
  useEffect(() => {
    if (mounted && status === "unauthenticated") {
      router.push("/api/auth/signin?callbackUrl=/checkout")
    }
  }, [mounted, status, router])

  if (!mounted || status === "loading") {
    return <p className="container mx-auto px-4 py-16 text-center">読み込み中...</p>
  }

  const handlePayment = async () => {
    try {
      setIsProcessing(true)

      // 注文を作成
      const orderId = await createOrder({
        userId: session?.user?.id as string,
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
          price: item.product.price,
        })),
        shippingAddress: shippingAddress || "",
        shippingCountry: country,
        shippingCost,
        paymentMethod: selectedMethod,
        totalAmount: totalPrice + shippingCost,
      })

      // 決済方法に応じた処理
      if (selectedMethod === "paypay") {
        // PayPayの決済ページへリダイレクト
        router.push(`/api/payment/paypay?orderId=${orderId}`)
      } else {
        // その他の決済方法の処理
        toast({
          title: "注文が完了しました",
          description: `注文番号: ${orderId}`,
        })
        clearCart()
        router.push(`/orders/${orderId}`)
      }
    } catch (error) {
      console.error("決済エラー:", error)
      toast({
        title: "エラーが発生しました",
        description: "もう一度お試しください",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">お支払い</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>決済方法の選択</CardTitle>
              <CardDescription>お支払い方法を選択してください</CardDescription>
            </CardHeader>
            <CardContent>
              <PaymentMethod selectedMethod={selectedMethod} setSelectedMethod={setSelectedMethod} />
            </CardContent>
            <CardFooter>
              <Button onClick={handlePayment} disabled={isProcessing} className="w-full">
                {isProcessing ? "処理中..." : "支払いを完了する"}
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div>
          <OrderSummary items={items} shippingCost={shippingCost} totalPrice={totalPrice} />
        </div>
      </div>
    </div>
  )
}
