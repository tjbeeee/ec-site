import { eq } from "drizzle-orm"
import { db } from "."
import { users } from "./schema"
import type { User } from "./types"
import { hashPassword } from "../utils"

// メールアドレスでユーザーを取得
export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1)

  return result.length > 0 ? result[0] : null
}

// IDでユーザーを取得
export async function getUserById(id: string): Promise<User | null> {
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1)

  return result.length > 0 ? result[0] : null
}

// 新規ユーザーを作成
export async function createUser(data: {
  email: string
  password: string
  name?: string
}): Promise<User> {
  const hashedPassword = await hashPassword(data.password)

  const result = await db
    .insert(users)
    .values({
      id: crypto.randomUUID(),
      email: data.email,
      password: hashedPassword,
      name: data.name || null,
    })
    .returning()

  return result[0]
}

// ユーザー情報を更新
export async function updateUser(
  id: string,
  data: Partial<{
    name: string
    email: string
    password: string
    image: string
  }>,
): Promise<User> {
  const updateData = { ...data }

  // パスワードがある場合はハッシュ化
  if (data.password) {
    updateData.password = await hashPassword(data.password)
  }

  const result = await db
    .update(users)
    .set({
      ...updateData,
      updatedAt: new Date(),
    })
    .where(eq(users.id, id))
    .returning()

  return result[0]
}
