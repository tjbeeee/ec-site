import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { sql } from "drizzle-orm"

export async function GET() {
  try {
    // 商品テーブルから最初の5件を取得
    const products = await db.execute(sql`
      SELECT * FROM products LIMIT 5
    `)

    return NextResponse.json({
      success: true,
      products: products.rows,
      count: products.rowCount,
    })
  } catch (error) {
    console.error("商品データ取得エラー:", error)

    return NextResponse.json(
      {
        success: false,
        message: "商品データの取得に失敗しました",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
