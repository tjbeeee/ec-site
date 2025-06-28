"use client"

import { Star, StarHalf } from "lucide-react"

interface StarRatingProps {
  rating: number
  max?: number
}

export function StarRating({ rating, max = 5 }: StarRatingProps) {
  // 評価を0.5単位で丸める
  const roundedRating = Math.round(rating * 2) / 2

  return (
    <div className="flex">
      {Array.from({ length: max }).map((_, i) => {
        const value = i + 1

        // 完全な星
        if (value <= roundedRating) {
          return <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        }

        // 半分の星
        if (value - 0.5 === roundedRating) {
          return <StarHalf key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        }

        // 空の星
        return <Star key={i} className="w-4 h-4 text-gray-300" />
      })}
    </div>
  )
}
