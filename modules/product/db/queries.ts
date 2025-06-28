import { db } from "@/lib/db"
import { categories, products, reviews } from "./schema"
import { eq, desc, asc, like, and, sql, count, avg } from "drizzle-orm"
import type { Product, Category, ProductWithReviews } from "../types"

// 商品一覧を取得
export async function getProducts({
  categoryId,
  search,
  sort = "newest",
  page = 1,
  limit = 12,
}: {
  categoryId?: number
  search?: string
  sort?: "newest" | "price_asc" | "price_desc" | "name_asc"
  page?: number
  limit?: number
}): Promise<Product[]> {
  let query = db.select().from(products)

  // カテゴリーフィルター
  if (categoryId) {
    query = query.where(eq(products.categoryId, categoryId))
  }

  // 検索フィルター
  if (search) {
    query = query.where(like(products.name, `%${search}%`))
  }

  // ソート
  switch (sort) {
    case "price_asc":
      query = query.orderBy(asc(products.price))
      break
    case "price_desc":
      query = query.orderBy(desc(products.price))
      break
    case "name_asc":
      query = query.orderBy(asc(products.name))
      break
    default:
      query = query.orderBy(desc(products.createdAt))
  }

  // ページネーション
  const offset = (page - 1) * limit
  query = query.limit(limit).offset(offset)

  return query
}

// 商品の総数を取得
export async function getProductsCount({
  categoryId,
  search,
}: {
  categoryId?: number
  search?: string
}): Promise<number> {
  let query = db.select({ count: count() }).from(products)

  // カテゴリーフィルター
  if (categoryId) {
    query = query.where(eq(products.categoryId, categoryId))
  }

  // 検索フィルター
  if (search) {
    query = query.where(like(products.name, `%${search}%`))
  }

  const result = await query
  return result[0].count
}

// 商品詳細を取得
export async function getProductById(id: number): Promise<ProductWithReviews | null> {
  const result = await db
    .select({
      product: products,
      averageRating: avg(reviews.rating).as("average_rating"),
    })
    .from(products)
    .leftJoin(reviews, eq(products.id, reviews.productId))
    .where(eq(products.id, id))
    .groupBy(products.id)

  if (result.length === 0) {
    return null
  }

  // 商品レビューを取得
  const productReviews = await db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, id))
    .orderBy(desc(reviews.createdAt))

  return {
    ...result[0].product,
    reviews: productReviews,
    averageRating: result[0].averageRating,
  }
}

// カテゴリー一覧を取得
export async function getCategories(): Promise<Category[]> {
  return db.select().from(categories).orderBy(asc(categories.name))
}

// カテゴリーを取得
export async function getCategoryById(id: number): Promise<Category | null> {
  const result = await db.select().from(categories).where(eq(categories.id, id))
  return result.length > 0 ? result[0] : null
}

// 関連商品を取得
export async function getRelatedProducts(productId: number, limit = 4): Promise<Product[]> {
  const product = await db.select().from(products).where(eq(products.id, productId)).limit(1)

  if (product.length === 0) {
    return []
  }

  const categoryId = product[0].categoryId

  if (!categoryId) {
    return db.select().from(products).where(sql`${products.id} != ${productId}`).orderBy(sql`RANDOM()`).limit(limit)
  }

  return db
    .select()
    .from(products)
    .where(and(eq(products.categoryId, categoryId), sql`${products.id} != ${productId}`))
    .orderBy(sql`RANDOM()`)
    .limit(limit)
}
