"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, CheckCircle } from "lucide-react"

export default function DatabaseSetup() {
  const [createTablesStatus, setCreateTablesStatus] = useState<{
    loading: boolean
    success?: boolean
    message?: string
  }>({ loading: false })

  const [seedDataStatus, setSeedDataStatus] = useState<{
    loading: boolean
    success?: boolean
    message?: string
  }>({ loading: false })

  const createTables = async () => {
    setCreateTablesStatus({ loading: true })
    try {
      const response = await fetch("/api/db/create-tables")
      const data = await response.json()
      setCreateTablesStatus({
        loading: false,
        success: data.success,
        message:
          data.message || (data.success ? "テーブルが正常に作成されました" : "テーブル作成中にエラーが発生しました"),
      })
    } catch (error) {
      setCreateTablesStatus({
        loading: false,
        success: false,
        message: `エラーが発生しました: ${error instanceof Error ? error.message : String(error)}`,
      })
    }
  }

  const seedData = async () => {
    setSeedDataStatus({ loading: true })
    try {
      const response = await fetch("/api/db/seed")
      const data = await response.json()
      setSeedDataStatus({
        loading: false,
        success: data.success,
        message:
          data.message ||
          (data.success ? "テストデータが正常に挿入されました" : "テストデータ挿入中にエラーが発生しました"),
      })
    } catch (error) {
      setSeedDataStatus({
        loading: false,
        success: false,
        message: `エラーが発生しました: ${error instanceof Error ? error.message : String(error)}`,
      })
    }
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">データベースセットアップ</h1>

      <div className="space-y-8">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">テーブル作成</h2>
          <p className="mb-4">必要なテーブルを作成します。既存のテーブルがある場合は削除されます。</p>

          <Button onClick={createTables} disabled={createTablesStatus.loading} className="mb-4">
            {createTablesStatus.loading ? "テーブルを作成中..." : "テーブルを作成"}
          </Button>

          {createTablesStatus.message && (
            <Alert variant={createTablesStatus.success ? "default" : "destructive"}>
              {createTablesStatus.success ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              <AlertTitle>{createTablesStatus.success ? "成功" : "エラー"}</AlertTitle>
              <AlertDescription>{createTablesStatus.message}</AlertDescription>
            </Alert>
          )}
        </div>

        <div className="p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">テストデータ挿入</h2>
          <p className="mb-4">テストデータをデータベースに挿入します。</p>

          <Button onClick={seedData} disabled={seedDataStatus.loading || !createTablesStatus.success} className="mb-4">
            {seedDataStatus.loading ? "テストデータを挿入中..." : "テストデータを挿入"}
          </Button>

          {seedDataStatus.message && (
            <Alert variant={seedDataStatus.success ? "default" : "destructive"}>
              {seedDataStatus.success ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              <AlertTitle>{seedDataStatus.success ? "成功" : "エラー"}</AlertTitle>
              <AlertDescription>{seedDataStatus.message}</AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </div>
  )
}
