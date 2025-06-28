import { getOrderById } from "@/lib/db/orders"
import { auth } from "@/lib/auth"
import { notFound, redirect } from "next/navigation"
import { formatCurrency, formatDate } from "@/lib/utils"
import { OrderStatusBadge } from "@/components/orders/order-status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const session = await auth()

  if (!session?.user) {
    redirect("/api/auth/signin?callbackUrl=/orders")
  }

  const order = await getOrderById(Number.parseInt(params.id))

  if (!order || order.userId !== session.user.id) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">注文詳細</h1>
        <Link href="/orders">
          <Button variant="outline">注文履歴に戻る</Button>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>注文 #{order.id}</CardTitle>
                <OrderStatusBadge status={order.status} />
              </div>
              <p className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <div className="relative w-16 h-16 overflow-hidden rounded">
                      <Image
                        src={item.product.imageUrl || "/placeholder.svg?height=64&width=64&query=製品"}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(item.price)} × {item.quantity}
                      </p>
                    </div>
                    <div className="font-medium">{formatCurrency(item.price * item.quantity)}</div>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span>小計</span>
                  <span>{formatCurrency(order.totalAmount - order.shippingCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span>配送料</span>
                  <span>{formatCurrency(order.shippingCost)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold">
                  <span>合計</span>
                  <span>{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>配送情報</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line">{order.shippingAddress}</p>
              <p className="mt-2">{order.shippingCountry}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>支払い情報</CardTitle>
            </CardHeader>
            <CardContent>
              <p>決済方法: {order.paymentMethod === "paypay" ? "PayPay" : order.paymentMethod}</p>
              <p className="mt-2">ステータス: {order.paymentStatus}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
