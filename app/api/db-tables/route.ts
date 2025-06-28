import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { sql } from "drizzle-orm"

export async function GET() {
  try {
    // データベース内のテーブル一覧を取得
    const tables = await db.execute(sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `)

    return NextResponse.json({
      success: true,
      tables: tables.rows,
    })
  } catch (error) {
    console.error("テーブル一覧取得エラー:", error)

    return NextResponse.json(
      {
        success: false,
        message: "テーブル一覧の取得に失敗しました",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
