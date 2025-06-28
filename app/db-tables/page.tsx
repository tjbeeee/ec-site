"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function DbTablesPage() {
  const [tables, setTables] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedTable, setSelectedTable] = useState<string | null>(null)
  const [tableStructure, setTableStructure] = useState<any[]>([])
  const [structureLoading, setStructureLoading] = useState(false)

  useEffect(() => {
    fetchTables()
  }, [])

  const fetchTables = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch("/api/db-tables")
      const data = await response.json()

      if (data.success) {
        setTables(data.tables)
      } else {
        setError(data.message || "テーブル一覧の取得に失敗しました")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "不明なエラーが発生しました")
    } finally {
      setLoading(false)
    }
  }

  const fetchTableStructure = async (tableName: string) => {
    try {
      setStructureLoading(true)
      setSelectedTable(tableName)

      const response = await fetch(`/api/db-tables/${tableName}`)
      const data = await response.json()

      if (data.success) {
        setTableStructure(data.columns)
      } else {
        setError(data.message || `テーブル ${tableName} の構造取得に失敗しました`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "不明なエラーが発生しました")
    } finally {
      setStructureLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">データベーステーブル一覧</h1>

      <Button onClick={fetchTables} disabled={loading} className="mb-4">
        {loading ? "読み込み中..." : "テーブル一覧を更新"}
      </Button>

      {error && (
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded">
          <h2 className="font-bold">エラー:</h2>
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <p>テーブル一覧を読み込み中...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">テーブル一覧</h2>
            {tables.length === 0 ? (
              <p>テーブルが見つかりません</p>
            ) : (
              <ul className="space-y-2">
                {tables.map((table, index) => (
                  <li key={index}>
                    <Button
                      variant="outline"
                      onClick={() => fetchTableStructure(table.table_name)}
                      className="w-full justify-start"
                    >
                      {table.table_name}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">
              {selectedTable ? `テーブル構造: ${selectedTable}` : "テーブルを選択してください"}
            </h2>
            {structureLoading ? (
              <p>テーブル構造を読み込み中...</p>
            ) : selectedTable ? (
              tableStructure.length > 0 ? (
                <div className="border rounded overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          カラム名
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          データ型
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          NULL許可
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {tableStructure.map((column, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap">{column.column_name}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{column.data_type}</td>
                          <td className="px-6 py-4 whitespace-nowrap">{column.is_nullable === "YES" ? "YES" : "NO"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>このテーブルにはカラムがありません</p>
              )
            ) : (
              <p>左側のリストからテーブルを選択してください</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
