import { db } from "./index"
import { categories } from "./schema"
import { eq } from "drizzle-orm"

// カテゴリー一覧を取得する関数
export async function getCategories() {
  try {
    const result = await db.select().from(categories)
    return result
  } catch (error) {
    console.error("カテゴリー一覧取得エラー:", error)
    return []
  }
}

// カテゴリー詳細を取得する関数
export async function getCategoryById(id: number) {
  try {
    const result = await db.select().from(categories).where(eq(categories.id, id))
    return result[0] || null
  } catch (error) {
    console.error("カテゴリー詳細取得エラー:", error)
    return null
  }
}
