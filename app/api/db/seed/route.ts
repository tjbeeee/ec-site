import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

export async function GET() {
  try {
    const sql = neon(process.env.DATABASE_URL!)

    // カテゴリーデータの挿入
    console.log("カテゴリーデータを挿入しています...")
    await sql`
      INSERT INTO categories (name, description)
      VALUES 
        ('電子機器', 'スマートフォン、タブレット、ノートパソコンなどの電子機器'),
        ('衣類', 'シャツ、ズボン、ドレス、靴などの衣類'),
        ('食品', '食料品、飲料、お菓子など'),
        ('家具', 'テーブル、椅子、ベッド、収納家具など'),
        ('書籍', '小説、マンガ、参考書、雑誌など')
    `

    // 商品データの挿入
    console.log("商品データを挿入しています...")
    await sql`
      INSERT INTO products (name, description, price, stock, image_url, category_id, weight, featured)
      VALUES 
        ('スマートフォンX', '最新のスマートフォン。高性能カメラと大容量バッテリー搭載。', 89800, 50, '/images/smartphone.jpg', 1, 200, true),
        ('ノートパソコンPro', '軽量で高性能なノートパソコン。長時間バッテリー。', 128000, 30, '/images/laptop.jpg', 1, 1500, true),
        ('ワイヤレスイヤホン', 'ノイズキャンセリング機能付きワイヤレスイヤホン。', 15800, 100, '/images/earphones.jpg', 1, 50, false),
        ('メンズTシャツ', '高品質コットン100%のTシャツ。サイズ：M, L, XL', 2980, 200, '/images/tshirt.jpg', 2, 300, false),
        ('レディースワンピース', 'エレガントなデザインのワンピース。サイズ：S, M, L', 5980, 150, '/images/dress.jpg', 2, 400, true),
        ('スニーカー', '快適で耐久性のあるスニーカー。サイズ：25cm-28cm', 7980, 100, '/images/sneakers.jpg', 2, 600, false),
        ('オーガニックコーヒー豆', '有機栽培のコーヒー豆。深煎り。', 1200, 300, '/images/coffee.jpg', 3, 250, false),
        ('チョコレートアソート', '高級チョコレートの詰め合わせ。', 2500, 150, '/images/chocolate.jpg', 3, 300, true),
        ('ダイニングテーブル', '天然木製のダイニングテーブル。4人用。', 35000, 10, '/images/table.jpg', 4, 15000, true),
        ('ソファ', '3人掛けの快適なソファ。ファブリック素材。', 48000, 5, '/images/sofa.jpg', 4, 25000, false),
        ('ベストセラー小説', '今年最も売れた小説。著者：山田太郎', 1500, 200, '/images/novel.jpg', 5, 400, false),
        ('料理本', '初心者でも作れる簡単レシピ集。', 2200, 150, '/images/cookbook.jpg', 5, 500, true)
    `

    // ユーザーデータの挿入
    console.log("ユーザーデータを挿入しています...")
    await sql`
      INSERT INTO users (name, email, password)
      VALUES 
        ('テストユーザー', 'test@example.com', '$2a$10$8KVj4kHZCCj0nJJGvwCIXO5JlKxK.UZ6L9JdpL5XRwZ9PTAwGJGFy'), -- パスワード: password
        ('山田太郎', 'yamada@example.com', '$2a$10$8KVj4kHZCCj0nJJGvwCIXO5JlKxK.UZ6L9JdpL5XRwZ9PTAwGJGFy'),
        ('佐藤花子', 'sato@example.com', '$2a$10$8KVj4kHZCCj0nJJGvwCIXO5JlKxK.UZ6L9JdpL5XRwZ9PTAwGJGFy')
    `

    // 配送料金データの挿入
    console.log("配送料金データを挿入しています...")
    await sql`
      INSERT INTO shipping_rates (country, weight_from, weight_to, rate)
      VALUES 
        ('JP', 0, 500, 500),
        ('JP', 501, 1000, 700),
        ('JP', 1001, 2000, 900),
        ('JP', 2001, 5000, 1200),
        ('JP', 5001, 10000, 1800),
        ('JP', 10001, 30000, 2500),
        ('US', 0, 500, 1500),
        ('US', 501, 1000, 2000),
        ('US', 1001, 2000, 2500),
        ('US', 2001, 5000, 3500),
        ('US', 5001, 10000, 5000),
        ('US', 10001, 30000, 8000),
        ('CN', 0, 500, 1000),
        ('CN', 501, 1000, 1500),
        ('CN', 1001, 2000, 2000),
        ('CN', 2001, 5000, 3000),
        ('CN', 5001, 10000, 4500),
        ('CN', 10001, 30000, 7000)
    `

    return NextResponse.json({
      success: true,
      message: "テストデータが正常に挿入されました",
    })
  } catch (error) {
    console.error("テストデータ挿入エラー:", error)
    return NextResponse.json(
      {
        success: false,
        message: "テストデータ挿入中にエラーが発生しました",
        error: String(error),
      },
      { status: 500 },
    )
  }
}
