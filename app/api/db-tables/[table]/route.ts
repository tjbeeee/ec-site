import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { sql } from "drizzle-orm"

export async function GET(request: Request, { params }: { params: { table: string } }) {
  const tableName = params.table

  try {
    // テーブルのカラム情報を取得
    const columns = await db.execute(sql`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = ${tableName}
      ORDER BY ordinal_position
    `)

    return NextResponse.json({
      success: true,
      tableName,
      columns: columns.rows,
    })
  } catch (error) {
    console.error(`テーブル ${tableName} の構造取得エラー:`, error)

    return NextResponse.json(
      {
        success: false,
        message: `テーブル ${tableName} の構造取得に失敗しました`,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
