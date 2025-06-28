import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // ミドルウェアの処理は不要になったため、常に次のハンドラに進む
  return NextResponse.next()
}

// ミドルウェアを適用するパスを指定（空の配列にして無効化）
export const config = {
  matcher: [],
}
