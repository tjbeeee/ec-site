import { type NextRequest, NextResponse } from "next/server"
import { getProductById } from "@/modules/product/db/queries"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number(params.id)

    if (isNaN(id)) {
      return NextResponse.json({ error: "無効な商品IDです" }, { status: 400 })
    }

    const product = await getProductById(id)

    if (!product) {
      return NextResponse.json({ error: "商品が見つかりません" }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.error("商品詳細の取得エラー:", error)
    return NextResponse.json({ error: "商品詳細の取得に失敗しました" }, { status: 500 })
  }
}
