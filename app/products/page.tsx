import { getCategories } from "@/lib/db/category"
import { getProducts, getProductsCount } from "@/lib/db/products"
import { ProductList } from "@/components/product/product-list"
import { Pagination } from "@/components/ui/pagination"

interface ProductsPageProps {
  searchParams: {
    categoryId?: string
    search?: string
    sort?: string
    page?: string
  }
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  // クエリパラメータを取得
  const categoryId = searchParams.categoryId ? Number(searchParams.categoryId) : undefined
  const search = searchParams.search
  const sort = (searchParams.sort as "newest" | "price_asc" | "price_desc" | "name_asc") || "newest"
  const page = Number(searchParams.page || "1")
  const limit = 12

  try {
    // データを取得
    const [products, totalProducts, categories] = await Promise.all([
      getProducts({ categoryId, search, sort, page, limit }),
      getProductsCount({ categoryId, search }),
      getCategories(),
    ])

    // 総ページ数を計算
    const totalPages = Math.ceil(totalProducts / limit)

    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">商品一覧</h1>

        <div className="mb-6">
          <p className="text-sm text-muted-foreground">{totalProducts}件の商品が見つかりました</p>
        </div>

        <ProductList products={products} />

        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              baseUrl={`/products?${new URLSearchParams({
                ...(categoryId && { categoryId: categoryId.toString() }),
                ...(search && { search }),
                ...(sort && { sort }),
              }).toString()}`}
            />
          </div>
        )}
      </div>
    )
  } catch (error) {
    console.error("商品一覧ページエラー:", error)
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">商品一覧</h1>
        <div className="p-4 bg-red-50 text-red-500 rounded-md">
          <p>商品データの取得中にエラーが発生しました。</p>
          <p>しばらく経ってからもう一度お試しください。</p>
        </div>
      </div>
    )
  }
}
