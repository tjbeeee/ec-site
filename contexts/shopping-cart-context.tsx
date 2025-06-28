"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useToast } from "@/hooks/use-toast"

// 商品の型定義
export type Product = {
  id: number
  name: string
  description: string
  price: number
  stock: number
  images: string[]
  category_id: number
  weight: number
  featured?: boolean
  imageUrl?: string
}

// カート内の商品アイテムの型定義
export type CartItem = {
  id: string
  product: Product
  quantity: number
}

// ショッピングカートのコンテキスト型定義
interface ShoppingCartContext {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  isEmpty: boolean
  addItem: (product: Product, quantity: number) => void
  updateItemQuantity: (itemId: string, quantity: number) => void
  removeItem: (itemId: string) => void
  clearCart: () => void
}

// コンテキストの作成
const ShoppingCartContext = createContext<ShoppingCartContext | undefined>(undefined)

// プロバイダーコンポーネント
export function ShoppingCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const { toast } = useToast()

  // ローカルストレージからカートを読み込む
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        const storedCart = localStorage.getItem("cart")
        if (storedCart) {
          setItems(JSON.parse(storedCart))
        }
      }
    } catch (error) {
      console.error("カートの読み込みエラー:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // カートの変更をローカルストレージに保存
  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(items))
    }
  }, [items, isLoaded])

  // 合計数量を計算
  const totalItems = items.reduce((total, item) => total + item.quantity, 0)

  // 合計金額を計算
  const totalPrice = items.reduce((total, item) => total + item.product.price * item.quantity, 0)

  // カートが空かどうか
  const isEmpty = items.length === 0

  // 商品をカートに追加
  const addItem = (product: Product, quantity: number) => {
    setItems((prevItems) => {
      // すでにカートに存在するかチェック
      const existingItemIndex = prevItems.findIndex((item) => item.product.id === product.id)

      if (existingItemIndex >= 0) {
        // 商品が既に存在する場合、数量を更新
        const updatedItems = [...prevItems]
        const newQuantity = updatedItems[existingItemIndex].quantity + quantity

        // 在庫数を超えていないかチェック
        if (newQuantity > product.stock) {
          toast({
            title: "在庫数を超えています",
            description: `最大${product.stock}個までしか追加できません`,
            variant: "destructive",
          })
          updatedItems[existingItemIndex].quantity = product.stock
        } else {
          updatedItems[existingItemIndex].quantity = newQuantity
          toast({
            title: "カートに追加しました",
            description: `${product.name} × ${quantity}`,
          })
        }
        return updatedItems
      } else {
        // 新しい商品を追加
        toast({
          title: "カートに追加しました",
          description: `${product.name} × ${quantity}`,
        })
        return [
          ...prevItems,
          {
            id: `${product.id}-${Date.now()}`,
            product,
            quantity,
          },
        ]
      }
    })
  }

  // 商品の数量を更新
  const updateItemQuantity = (itemId: string, quantity: number) => {
    setItems((prevItems) => prevItems.map((item) => (item.id === itemId ? { ...item, quantity } : item)))
  }

  // 商品をカートから削除
  const removeItem = (itemId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== itemId))
    toast({
      title: "商品をカートから削除しました",
    })
  }

  // カートを空にする
  const clearCart = () => {
    setItems([])
  }

  return (
    <ShoppingCartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        isEmpty,
        addItem,
        updateItemQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  )
}

// カスタムフック
export function useShoppingCart() {
  const context = useContext(ShoppingCartContext)
  if (context === undefined) {
    throw new Error("useShoppingCart must be used within a ShoppingCartProvider")
  }
  return context
}
