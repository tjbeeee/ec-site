"use server"

import { revalidatePath } from "next/cache"
import { createOrder as dbCreateOrder } from "../db/orders"
import { auth } from "../auth"

type OrderItemInput = {
  productId: number
  quantity: number
  price: number
}

type OrderInput = {
  userId: string
  items: OrderItemInput[]
  shippingAddress: string
  shippingCountry: string
  shippingCost: number
  paymentMethod: string
  totalAmount: number
}

export async function createOrder(input: OrderInput): Promise<number> {
  const session = await auth()

  if (!session?.user || session.user.id !== input.userId) {
    throw new Error("認証エラー")
  }

  try {
    const orderId = await dbCreateOrder({
      userId: input.userId,
      items: input.items,
      shippingAddress: input.shippingAddress,
      shippingCountry: input.shippingCountry,
      shippingCost: input.shippingCost,
      paymentMethod: input.paymentMethod,
      totalAmount: input.totalAmount,
    })

    // 在庫の更新やその他の処理をここに追加

    revalidatePath("/orders")
    return orderId
  } catch (error) {
    console.error("注文作成エラー:", error)
    throw new Error("注文の作成に失敗しました")
  }
}
