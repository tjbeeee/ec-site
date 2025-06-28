import { type NextRequest, NextResponse } from "next/server"
import { getOrderById, updateOrderPaymentStatus } from "@/lib/db/orders"
import { createPayPayPayment, getPaymentDetails } from "@/lib/payment/paypay"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const orderId = searchParams.get("orderId")

  if (!orderId) {
    return NextResponse.json({ error: "注文IDが必要です" }, { status: 400 })
  }

  try {
    const order = await getOrderById(Number.parseInt(orderId))

    if (!order) {
      return NextResponse.json({ error: "注文が見つかりません" }, { status: 404 })
    }

    // PayPayの決済リンクを作成
    const paymentLink = await createPayPayPayment({
      amount: order.totalAmount,
      orderId: `ORDER-${order.id}`,
      orderDescription: `注文 #${order.id}`,
      userAgent: request.headers.get("user-agent") || "",
    })

    // 決済リンクにリダイレクト
    return NextResponse.redirect(paymentLink)
  } catch (error) {
    console.error("PayPay決済エラー:", error)
    return NextResponse.json({ error: "決済の作成に失敗しました" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  // PayPayからのコールバック処理
  try {
    const data = await request.json()
    const { orderId, status } = data

    if (!orderId || !status) {
      return NextResponse.json({ error: "無効なリクエスト" }, { status: 400 })
    }

    // 注文IDからオリジナルの注文IDを取得
    const originalOrderId = orderId.replace("ORDER-", "")

    // 決済ステータスの更新
    const paymentDetails = await getPaymentDetails(orderId)

    if (paymentDetails.status === "COMPLETED") {
      await updateOrderPaymentStatus(Number.parseInt(originalOrderId), "paid")
    } else {
      await updateOrderPaymentStatus(Number.parseInt(originalOrderId), "failed")
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("PayPayコールバックエラー:", error)
    return NextResponse.json({ error: "処理に失敗しました" }, { status: 500 })
  }
}
