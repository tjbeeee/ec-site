export type Product = {
  id: number
  name: string
  description: string | null
  price: number
  weight: number
  stock: number
  images: string[] | null
  categoryId: number | null
  createdAt: Date
  updatedAt: Date
}

export type Category = {
  id: number
  name: string
  createdAt: Date
  updatedAt: Date
}

export type Review = {
  id: number
  productId: number
  userId: number
  rating: number
  comment: string | null
  createdAt: Date
  updatedAt: Date
}

export type ProductWithCategory = Product & {
  category: Category | null
}

export type ProductWithReviews = Product & {
  reviews: Review[]
  averageRating: number | null
}
