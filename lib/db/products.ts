import { db } from "./index"
import { products, categories } from "./schema"
import { eq, like, desc, asc, sql, and } from "drizzle-orm"

// おすすめ商品を取得する関数
export async function getFeaturedProducts(limit = 4) {
  try {
    const result = await db
      .select({
        id: products.id,
        name: products.name,
        description: products.description,
        price: products.price,
        stock: products.stock,
        image_url: products.image_url,
        category_id: products.category_id,
        featured: products.featured,
        created_at: products.created_at,
        updated_at: products.updated_at,
        category_name: categories.name,
      })
      .from(products)
      .leftJoin(categories, eq(products.category_id, categories.id))
      .where(eq(products.featured, true))
      .limit(limit)

    return result
  } catch (error) {
    console.error("おすすめ商品取得エラー:", error)
    return []
  }
}

// 商品一覧を取得する関数
export async function getProducts({ categoryId, search, sort = "newest", page = 1, limit = 12 } = {}) {
  try {
    const offset = (page - 1) * limit

    // 基本クエリ
    let query = db
      .select({
        id: products.id,
        name: products.name,
        description: products.description,
        price: products.price,
        stock: products.stock,
        image_url: products.image_url,
        category_id: products.category_id,
        featured: products.featured,
        created_at: products.created_at,
        updated_at: products.updated_at,
        category_name: categories.name,
      })
      .from(products)
      .leftJoin(categories, eq(products.category_id, categories.id))

    // 条件の配列
    const conditions = []

    // カテゴリーフィルター
    if (categoryId) {
      conditions.push(eq(products.category_id, categoryId))
    }

    // 検索フィルター
    if (search) {
      conditions.push(like(products.name, `%${search}%`))
    }

    // 条件を適用
    if (conditions.length > 0) {
      query = query.where(and(...conditions))
    }

    // ソート
    if (sort === "price_asc") {
      query = query.orderBy(asc(products.price))
    } else if (sort === "price_desc") {
      query = query.orderBy(desc(products.price))
    } else if (sort === "name_asc") {
      query = query.orderBy(asc(products.name))
    } else {
      query = query.orderBy(desc(products.created_at))
    }

    // ページネーション
    query = query.limit(limit).offset(offset)

    // クエリの実行
    const result = await query

    return result
  } catch (error) {
    console.error("商品一覧取得エラー:", error)
    console.error(error.stack)
    return []
  }
}

// 商品詳細を取得する関数
export async function getProductById(id) {
  try {
    const result = await db
      .select({
        id: products.id,
        name: products.name,
        description: products.description,
        price: products.price,
        stock: products.stock,
        image_url: products.image_url,
        category_id: products.category_id,
        featured: products.featured,
        created_at: products.created_at,
        updated_at: products.updated_at,
        category_name: categories.name,
      })
      .from(products)
      .leftJoin(categories, eq(products.category_id, categories.id))
      .where(eq(products.id, id))
      .limit(1)

    return result[0] || null
  } catch (error) {
    console.error("商品詳細取得エラー:", error)
    return null
  }
}

// 商品の総数を取得する関数
export async function getProductsCount({ categoryId, search } = {}) {
  try {
    // 条件の配列
    const conditions = []

    // カテゴリーフィルター
    if (categoryId) {
      conditions.push(eq(products.category_id, categoryId))
    }

    // 検索フィルター
    if (search) {
      conditions.push(like(products.name, `%${search}%`))
    }

    // クエリの実行
    const result = await db
      .select({ count: sql<number>`count(*)` })
      .from(products)
      .where(conditions.length > 0 ? and(...conditions) : undefined)

    return result[0]?.count || 0
  } catch (error) {
    console.error("商品数取得エラー:", error)
    return 0
  }
}
