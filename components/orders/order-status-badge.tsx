import { Badge } from "@/components/ui/badge"
import type { OrderStatus } from "@/lib/db/types"

interface OrderStatusBadgeProps {
  status: OrderStatus
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  switch (status) {
    case "pending":
      return <Badge variant="outline">処理中</Badge>
    case "processing":
      return <Badge variant="secondary">発送準備中</Badge>
    case "shipped":
      return <Badge variant="default">発送済み</Badge>
    case "delivered":
      return <Badge variant="success">配達済み</Badge>
    case "cancelled":
      return <Badge variant="destructive">キャンセル</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}
