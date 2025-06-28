import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="relative flex flex-col items-center justify-center text-center py-20 px-4">
        <div className="absolute inset-0 z-0">
          <Image
            src="/japanese-online-shopping.png"
            alt="ECサイトヒーロー画像"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            世界中の商品を
            <br className="md:hidden" />
            あなたのもとへ
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            簡単決済、海外発送対応。あなたのライフスタイルに合わせた商品を幅広く取り揃えています。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/products">商品を見る</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/shipping">海外発送について</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
