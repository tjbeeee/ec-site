import { notFound } from "next/navigation"
import Image from "next/image"
import { getProductById } from "@/lib/db/products"
import { formatCurrency } from "@/lib/utils"
import { AddToCartButton } from "@/components/product/add-to-cart-button"

export default async function ProductPage({ params }: { params: { id: string } }) {
  const productId = Number.parseInt(params.id)

  if (isNaN(productId)) {
    notFound()
  }

  const product = await getProductById(productId)

  if (!product) {
    notFound()
  }

  // 画像URLの処理
  const imageUrl = product.image_url || `/api/images/${encodeURIComponent(product.name)}`

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 商品画像 */}
        <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* 商品情報 */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-semibold mt-4">{formatCurrency(product.price)}</p>

          <div className="mt-6">
            <h2 className="text-lg font-medium">商品説明</h2>
            <p className="mt-2 text-gray-600">{product.description}</p>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium">カテゴリー</h2>
            <p className="mt-2 text-gray-600">{product.category_name || "未分類"}</p>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium">在庫状況</h2>
            <p className="mt-2 text-gray-600">
              {product.stock > 0 ? `在庫あり（残り${product.stock}個）` : "在庫切れ"}
            </p>
          </div>

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  )
}
