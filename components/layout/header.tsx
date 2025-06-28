"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useShoppingCart } from "@/contexts/shopping-cart-context"
import { Button } from "@/components/ui/button"

export default function Header() {
  const { totalItems } = useShoppingCart()

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          ECサイト
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/products" className="hover:underline">
            商品一覧
          </Link>
          <Link href="/cart" className="relative">
            <Button variant="outline" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full w-5 h-5 text-xs flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
