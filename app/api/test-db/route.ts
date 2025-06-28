import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { sql } from "drizzle-orm"

export async function GET() {
  try {
    // 最も単純なクエリでテスト
    const result = await db.execute(sql`SELECT 1 as test`)

    return NextResponse.json({
      success: true,
      message: "データベース接続テスト成功",
      result,
    })
  } catch (error) {
    console.error("データベース接続テストエラー:", error)

    return NextResponse.json(
      {
        success: false,
        message: "データベース接続テスト失敗",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
