import { getUserOrders } from "@/lib/db/orders"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { OrderCard } from "@/components/orders/order-card"

export default async function OrdersPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/api/auth/signin?callbackUrl=/orders")
  }

  const orders = await getUserOrders(session.user.id)

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">注文履歴</h1>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">注文履歴はありません</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}
