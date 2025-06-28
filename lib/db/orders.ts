import { desc, eq } from "drizzle-orm"
import { db } from "."
import { orders, orderItems, products } from "./schema"
import type { OrderStatus, OrderWithItems, PaymentStatus } from "./types"

// ユーザーの注文を取得
export async function getUserOrders(userId: string): Promise<OrderWithItems[]> {
  const result = await db
    .select({
      order: orders,
    })
    .from(orders)
    .where(eq(orders.userId, userId))
    .orderBy(desc(orders.createdAt))

  // 注文アイテムを取得
  const ordersWithItems: OrderWithItems[] = []

  for (const { order } of result) {
    const items = await db
      .select({
        item: orderItems,
        product: products,
      })
      .from(orderItems)
      .leftJoin(products, eq(orderItems.productId, products.id))
      .where(eq(orderItems.orderId, order.id))

    ordersWithItems.push({
      ...order,
      items: items.map(({ item, product }) => ({
        ...item,
        product,
      })),
    })
  }

  return ordersWithItems
}

// 注文をIDで取得
export async function getOrderById(id: number): Promise<OrderWithItems | null> {
  const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1)

  if (result.length === 0) return null

  const order = result[0]

  // 注文アイテムを取得
  const items = await db
    .select({
      item: orderItems,
      product: products,
    })
    .from(orderItems)
    .leftJoin(products, eq(orderItems.productId, products.id))
    .where(eq(orderItems.orderId, order.id))

  return {
    ...order,
    items: items.map(({ item, product }) => ({
      ...item,
      product,
    })),
  }
}

// 新しい注文を作成
export async function createOrder(data: {
  userId: string
  totalAmount: number
  shippingAddress: string
  shippingCountry: string
  shippingCost: number
  paymentMethod: string
  items: { productId: number; quantity: number; price: number }[]
}): Promise<number> {
  // 注文を作成
  const result = await db
    .insert(orders)
    .values({
      userId: data.userId,
      totalAmount: data.totalAmount,
      shippingAddress: data.shippingAddress,
      shippingCountry: data.shippingCountry,
      shippingCost: data.shippingCost,
      paymentMethod: data.paymentMethod,
      status: "pending",
      paymentStatus: "pending",
    })
    .returning({ id: orders.id })

  const orderId = result[0].id

  // 注文アイテムを作成
  for (const item of data.items) {
    await db.insert(orderItems).values({
      orderId,
      productId: item.productId,
      quantity: item.quantity,
      price: item.price,
    })
  }

  return orderId
}

// 注文ステータスを更新
export async function updateOrderStatus(id: number, status: OrderStatus): Promise<void> {
  await db
    .update(orders)
    .set({
      status,
      updatedAt: new Date(),
    })
    .where(eq(orders.id, id))
}

// 支払いステータスを更新
export async function updateOrderPaymentStatus(id: number, paymentStatus: PaymentStatus): Promise<void> {
  await db
    .update(orders)
    .set({
      paymentStatus,
      updatedAt: new Date(),
    })
    .where(eq(orders.id, id))
}
