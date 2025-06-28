import { type NextRequest, NextResponse } from "next/server"
import { updateOrderPaymentStatus, updateOrderStatus } from "@/lib/db/orders"
import { verifyPayPayWebhook } from "@/lib/payment/paypay"

export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get("x-paypay-signature")
    const rawBody = await req.text()

    // 署名の検証
    if (!signature || !verifyPayPayWebhook(rawBody, signature)) {
      return NextResponse.json({ error: "無効な署名" }, { status: 401 })
    }

    const payload = JSON.parse(rawBody)
    const { data } = payload

    // 注文IDを取得
    const orderId = data.orderId.replace("ORDER-", "")

    if (data.event === "payment.completed") {
      // 支払い完了時の処理
      await updateOrderPaymentStatus(Number.parseInt(orderId), "paid")
      await updateOrderStatus(Number.parseInt(orderId), "processing")
    } else if (data.event === "payment.failed") {
      // 支払い失敗時の処理
      await updateOrderPaymentStatus(Number.parseInt(orderId), "failed")
      await updateOrderStatus(Number.parseInt(orderId), "cancelled")
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Webhook処理エラー:", error)
    return NextResponse.json({ error: "Webhook処理エラー" }, { status: 500 })
  }
}
