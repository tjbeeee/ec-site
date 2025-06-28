import { drizzle } from "drizzle-orm/neon-http"
import { neon } from "@neondatabase/serverless"
import * as schema from "./schema"

// データベース接続を作成
const sql = neon(process.env.DATABASE_URL!)
export const db = drizzle(sql, { schema })

// デバッグ用のログ
console.log("データベース接続を初期化しました")
