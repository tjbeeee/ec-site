"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function TestDbPage() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const testConnection = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/test-db")
      const data = await response.json()

      setResult(data)

      if (!data.success) {
        setError(data.message || "不明なエラーが発生しました")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "不明なエラーが発生しました")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">データベース接続テスト</h1>

      <Button onClick={testConnection} disabled={loading}>
        {loading ? "テスト中..." : "接続テスト実行"}
      </Button>

      {error && (
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded">
          <h2 className="font-bold">エラー:</h2>
          <p>{error}</p>
        </div>
      )}

      {result && !error && (
        <div className="mt-4 p-4 bg-green-100 text-green-700 rounded">
          <h2 className="font-bold">結果:</h2>
          <pre className="mt-2 whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
