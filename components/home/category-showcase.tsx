import Link from "next/link"
import Image from "next/image"
import type { Category } from "@/lib/db/types"

interface CategoryShowcaseProps {
  categories: Category[]
}

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/products?category=${category.id}`}
          className="group relative overflow-hidden rounded-lg aspect-square"
        >
          <Image
            src={category.imageUrl || `/placeholder.svg?height=300&width=300&query=${category.name}`}
            alt={category.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <h3 className="text-white font-semibold p-4 w-full">{category.name}</h3>
          </div>
        </Link>
      ))}
    </div>
  )
}
