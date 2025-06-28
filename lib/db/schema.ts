import { relations } from "drizzle-orm"
import { pgTable, serial, varchar, text, timestamp, integer, boolean, numeric } from "drizzle-orm/pg-core"

// カテゴリーテーブル
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// 商品テーブル
export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  price: numeric("price").notNull(),
  stock: integer("stock").notNull().default(0),
  image_url: text("image_url"), // images から image_url に戻す
  category_id: integer("category_id"),
  weight: numeric("weight").notNull().default(0),
  featured: boolean("featured").default(false),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// ユーザーテーブル
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// 注文テーブル
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id"),
  status: varchar("status", { length: 50 }).notNull().default("pending"),
  total_amount: numeric("total_amount").notNull(),
  shipping_address: text("shipping_address").notNull(),
  shipping_country: varchar("shipping_country", { length: 2 }).notNull(),
  shipping_cost: numeric("shipping_cost").notNull(),
  payment_method: varchar("payment_method", { length: 50 }).notNull(),
  payment_status: varchar("payment_status", { length: 50 }).notNull().default("pending"),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// 注文商品テーブル
export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  order_id: integer("order_id").notNull(),
  product_id: integer("product_id").notNull(),
  quantity: integer("quantity").notNull(),
  price: numeric("price").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// 配送料金テーブル
export const shippingRates = pgTable("shipping_rates", {
  id: serial("id").primaryKey(),
  country: varchar("country", { length: 2 }).notNull(),
  weightFrom: integer("weight_from").notNull(),
  weightTo: integer("weight_to").notNull(),
  rate: numeric("rate").notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
  updated_at: timestamp("updated_at").notNull().defaultNow(),
})

// リレーションの定義
export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}))

export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.category_id],
    references: [categories.id],
  }),
  orderItems: many(orderItems),
}))

export const usersRelations = relations(users, ({ many }) => ({
  orders: many(orders),
}))

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, {
    fields: [orders.user_id],
    references: [users.id],
  }),
  items: many(orderItems),
}))

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.order_id],
    references: [orders.id],
  }),
  product: one(products, {
    fields: [orderItems.product_id],
    references: [products.id],
  }),
}))
