// 型定義
export type User = {
  id: number
  name: string | null
  email: string
  password: string
  role: "CUSTOMER" | "ADMIN"
  created_at: Date
  updated_at: Date
}

export type Account = {
  id: number
  user_id: number
  type: string
  provider: string
  provider_account_id: string
  refresh_token: string | null
  access_token: string | null
  expires_at: number | null
  token_type: string | null
  scope: string | null
  id_token: string | null
  session_state: string | null
}

export type Session = {
  id: number
  user_id: number
  expires: Date
  session_token: string
}

export type Address = {
  id: number
  user_id: number
  full_name: string
  address_line1: string
  address_line2: string | null
  city: string
  state: string | null
  postal_code: string
  country: string
  phone: string
  is_default: boolean
  created_at: Date
  updated_at: Date
}

export type Category = {
  id: number
  name: string
  created_at: Date
  updated_at: Date
}

export type Product = {
  id: number
  name: string
  description: string | null
  price: number
  stock: number
  images: string[] | null
  category_id: number
  weight: number
  created_at: Date
  updated_at: Date
}

export type OrderStatus = "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED"

export type Order = {
  id: number
  user_id: number
  status: OrderStatus
  address_id: number
  payment_method: string
  payment_id: string | null
  total_amount: number
  shipping_cost: number
  created_at: Date
  updated_at: Date
}

export type OrderItem = {
  id: number
  order_id: number
  product_id: number
  quantity: number
  price: number
}

export type Coupon = {
  id: number
  code: string
  description: string | null
  discount_type: "PERCENTAGE" | "FIXED"
  discount_value: number
  min_purchase: number | null
  max_discount: number | null
  is_active: boolean
  valid_from: Date
  valid_until: Date | null
  usage_limit: number | null
  usage_count: number
  created_at: Date
  updated_at: Date
}

export type OrderCoupon = {
  id: number
  order_id: number
  coupon_id: number
  discount_amount: number
  created_at: Date
}

export type PaypayPayment = {
  id: number
  order_id: number
  payment_id: string
  status: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED"
  amount: number
  currency: string
  qr_code_url: string | null
  deep_link: string | null
  created_at: Date
  updated_at: Date
}

export type ShipmentTracking = {
  id: number
  order_id: number
  carrier: string
  tracking_number: string
  status: "PENDING" | "IN_TRANSIT" | "DELIVERED" | "FAILED"
  estimated_delivery: Date | null
  actual_delivery: Date | null
  created_at: Date
  updated_at: Date
}

export type ShippingRate = {
  id: number
  country_code: string
  base_rate: number
  per_kg_rate: number
  min_weight: number
  max_weight: number | null
}

export type ShippingRestriction = {
  id: number
  country_code: string
  is_available: boolean
  max_weight: number | null
  prohibited_items: string[] | null
  customs_info: string | null
  created_at: Date
  updated_at: Date
}

export type Review = {
  id: number
  product_id: number
  user_id: number
  rating: number
  comment: string | null
  created_at: Date
  updated_at: Date
}

export type VerificationToken = {
  identifier: string
  token: string
  expires: Date
}

// カート用の型定義
export type CartItem = {
  id: string
  product_id: number
  quantity: number
}

// 関連データを含む型定義
export type ProductWithCategory = Product & {
  category: Category
}

export type OrderWithDetails = Order & {
  items: (OrderItem & { product: Product })[]
  address: Address
  coupons?: (OrderCoupon & { coupon: Coupon })[]
  paypayPayment?: PaypayPayment
  tracking?: ShipmentTracking
}

export type ProductWithReviews = Product & {
  reviews: (Review & { user: User })[]
  category: Category
}

export type UserWithAddresses = User & {
  addresses: Address[]
}

export type CartItemWithProduct = {
  id: string
  product: Product
  quantity: number
}

export type OrderWithItems = Order & {
  items: (OrderItem & { product: Product })[]
}

export type PaymentStatus = "pending" | "paid" | "failed"
