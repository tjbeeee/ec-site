import { db } from "./db"
import { shippingRates } from "./db/schema"
import { and, gte, lte, eq } from "drizzle-orm"

// 配送料を計算する関数
export async function calculateShipping(weight: number, country: string): Promise<number> {
  try {
    // 配送料金テーブルから適切なレートを取得
    const rates = await db
      .select()
      .from(shippingRates)
      .where(
        and(
          eq(shippingRates.country, country),
          lte(shippingRates.weightFrom, weight),
          gte(shippingRates.weightTo, weight),
        ),
      )

    if (rates.length > 0) {
      return Number(rates[0].rate)
    }

    // 適切なレートが見つからない場合は、基本料金を返す
    return getDefaultShippingRate(country)
  } catch (error) {
    console.error("配送料計算エラー:", error)
    return getDefaultShippingRate(country)
  }
}

// デフォルトの配送料を取得
function getDefaultShippingRate(country: string): number {
  // 日本国内
  if (country === "JP") {
    return 800
  }

  // アジア
  if (["CN", "KR", "TW", "HK", "SG", "TH", "VN", "MY", "ID", "PH"].includes(country)) {
    return 1500
  }

  // 北米
  if (["US", "CA"].includes(country)) {
    return 2000
  }

  // ヨーロッパ
  if (["GB", "FR", "DE", "IT", "ES", "NL", "BE", "SE", "DK", "FI", "PT", "GR"].includes(country)) {
    return 2500
  }

  // その他の地域
  return 3000
}
