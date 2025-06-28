import { ProductCard } from "@/components/product/product-card"
import { getFeaturedProducts } from "@/lib/db/products"
import { getCategories } from "@/lib/db/category"
import { HeroSection } from "@/components/home/hero-section"
import { CategoryShowcase } from "@/components/home/category-showcase"

export default async function Home() {
  let featuredProducts = []
  let categories = []

  try {
    // データ取得を試みる
    const productsPromise = getFeaturedProducts()
    const categoriesPromise = getCategories()

    // 並列でデータを取得
    const [productsResult, categoriesResult] = await Promise.all([productsPromise, categoriesPromise])

    featuredProducts = productsResult
    categories = categoriesResult
  } catch (error) {
    console.error("ホームページデータ取得エラー:", error)
    // エラー時は空の配列を使用
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <HeroSection />

      {categories.length > 0 && (
        <section className="my-12">
          <h2 className="text-3xl font-bold mb-6">カテゴリー</h2>
          <CategoryShowcase categories={categories} />
        </section>
      )}

      <section className="my-12">
        <h2 className="text-3xl font-bold mb-6">おすすめ商品</h2>
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">現在おすすめ商品はありません</p>
        )}
      </section>
    </div>
  )
}
