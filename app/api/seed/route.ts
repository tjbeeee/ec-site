import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { categories, products } from "@/lib/db/schema"

export async function GET() {
  try {
    // カテゴリーデータを挿入
    const insertedCategories = await db
      .insert(categories)
      .values([
        { name: "衣類", description: "Tシャツ、ジャケット、パンツなど" },
        { name: "電子機器", description: "スマートフォン、タブレット、ノートパソコンなど" },
        { name: "食品", description: "お菓子、飲料、調味料など" },
        { name: "本・雑誌", description: "小説、マンガ、雑誌など" },
      ])
      .returning()

    // 商品データを挿入
    const categoryIds = insertedCategories.map((c) => c.id)

    await db.insert(products).values([
      {
        name: "プレミアムTシャツ",
        description: "高品質の綿100%素材を使用した快適な着心地のTシャツです。",
        price: 2500,
        stock: 100,
        image_url: "https://placehold.co/600x400?text=Premium+Tシャツ",
        category_id: categoryIds[0],
        weight: 200,
        featured: true,
      },
      {
        name: "スマートウォッチ",
        description: "健康管理や通知確認に便利なスマートウォッチです。",
        price: 15000,
        stock: 50,
        image_url: "https://placehold.co/600x400?text=スマートウォッチ",
        category_id: categoryIds[1],
        weight: 50,
        featured: true,
      },
      {
        name: "オーガニックチョコレート",
        description: "有機カカオを使用した体に優しいチョコレートです。",
        price: 800,
        stock: 200,
        image_url: "https://placehold.co/600x400?text=オーガニックチョコレート",
        category_id: categoryIds[2],
        weight: 100,
        featured: true,
      },
      {
        name: "ベストセラー小説",
        description: "全国で話題のベストセラー小説です。",
        price: 1500,
        stock: 150,
        image_url: "https://placehold.co/600x400?text=ベストセラー小説",
        category_id: categoryIds[3],
        weight: 300,
        featured: true,
      },
      {
        name: "デニムジーンズ",
        description: "耐久性のある快適なデニムジーンズです。",
        price: 5000,
        stock: 80,
        image_url: "https://placehold.co/600x400?text=デニムジーンズ",
        category_id: categoryIds[0],
        weight: 500,
        featured: false,
      },
      {
        name: "ワイヤレスイヤホン",
        description: "高音質で長時間使用可能なワイヤレスイヤホンです。",
        price: 12000,
        stock: 60,
        image_url: "https://placehold.co/600x400?text=ワイヤレスイヤホン",
        category_id: categoryIds[1],
        weight: 30,
        featured: false,
      },
    ])

    return NextResponse.json({
      success: true,
      message: "テストデータを正常に挿入しました",
    })
  } catch (error) {
    console.error("テストデータ挿入エラー:", error)

    return NextResponse.json(
      {
        success: false,
        message: "テストデータの挿入に失敗しました",
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
