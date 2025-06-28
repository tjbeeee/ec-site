import { integer, numeric, pgTable, serial, text, timestamp, boolean, varchar } from "drizzle-orm/pg-core"

// 商品テーブル
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  price: numeric("price").notNull(),
  image_url: text("image_url"),
  stock: integer("stock").notNull().default(0),
  weight: integer("weight").notNull().default(0),
  featured: boolean("featured").default(false),
  category_id: integer("category_id"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// カテゴリーテーブル
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  image_url: text("image_url"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// レビューテーブル
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  product_id: integer("product_id").notNull(),
  user_id: integer("user_id").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})
