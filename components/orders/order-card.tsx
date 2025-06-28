import Link from "next/link"
import { formatCurrency, formatDate } from "@/lib/utils"
import type { OrderWithItems } from "@/lib/db/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { OrderStatusBadge } from "@/components/orders/order-status-badge"
import { ChevronRight } from "lucide-react"

interface OrderCardProps {
  order: OrderWithItems
}

export function OrderCard({ order }: OrderCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <h3 className="font-semibold">注文 #{order.id}</h3>
          <p className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">商品数</span>
            <span>{order.items.length}点</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">合計</span>
            <span className="font-medium">{formatCurrency(order.totalAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">支払い状況</span>
            <span>{order.paymentStatus === "paid" ? "支払い済み" : "未払い"}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" asChild>
          <Link href={`/orders/${order.id}`}>
            詳細を見る
            <ChevronRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
