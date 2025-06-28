import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { name: string } }) {
  try {
    // 画像名からファイル名を抽出
    const fileName = decodeURIComponent(params.name)

    // 商品名を整形
    const productName = fileName.replace(/[-_]/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())

    // 商品名からハッシュ値を生成して色を決定
    const nameHash = Array.from(productName).reduce((acc, char) => acc + char.charCodeAt(0), 0)

    // 色のバリエーション
    const colors = [
      "#3498db", // 青
      "#2ecc71", // 緑
      "#e74c3c", // 赤
      "#f39c12", // オレンジ
      "#9b59b6", // 紫
      "#1abc9c", // ターコイズ
      "#34495e", // 紺
      "#7f8c8d", // グレー
    ]

    const backgroundColor = colors[nameHash % colors.length]
    const textColor = "#ffffff"

    // SVG画像を生成
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="${backgroundColor}" />
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="24" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">
          ${productName}
        </text>
      </svg>
    `

    // SVG画像を返す
    return new NextResponse(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    })
  } catch (error) {
    console.error("画像プレースホルダー生成エラー:", error)
    return new NextResponse("Error generating image", { status: 500 })
  }
}
