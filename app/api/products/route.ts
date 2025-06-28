import { type NextRequest, NextResponse } from "next/server"
import { getProducts, getProductsCount } from "@/modules/product/db/queries"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams

    // クエリパラメータを取得
    const categoryId = searchParams.get("categoryId") ? Number(searchParams.get("categoryId")) : undefined
    const search = searchParams.get("search") || undefined
    const sort = (searchParams.get("sort") as "newest" | "price_asc" | "price_desc" | "name_asc") || "newest"
    const page = Number(searchParams.get("page") || "1")
    const limit = Number(searchParams.get("limit") || "12")

    // 商品データを取得
    const [products, total] = await Promise.all([
      getProducts({ categoryId, search, sort, page, limit }),
      getProductsCount({ categoryId, search }),
    ])

    return NextResponse.json({
      products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("商品データの取得エラー:", error)
    return NextResponse.json({ error: "商品データの取得に失敗しました" }, { status: 500 })
  }
}
