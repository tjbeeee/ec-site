import { NextResponse } from "next/server"

export async function GET() {
  // 環境変数の存在チェック（値は表示しない）
  const envVars = {
    DATABASE_URL: !!process.env.DATABASE_URL,
    // 他の環境変数も必要に応じて追加
  }

  return NextResponse.json({
    environment: process.env.NODE_ENV,
    variables: envVars,
  })
}
