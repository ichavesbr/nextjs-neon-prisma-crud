"use client"

import { useTransition } from "react"
import { deleteItemAction } from "../actions"
import Link from "next/link"

type Item = {
  id: string
  name: string
  createdAt: Date
}

export function ItemList({ items }: { items: Item[] }) {
  const [isPending, startTransition] = useTransition()

  return (
    <div className="space-y-2">
      {items.map(item => (
        <div
          key={item.id}
          className="flex flex-col sm:flex-row sm:items-center justify-between bg-gray-800 text-white p-4 rounded max-w-xl gap-2 border border-gray-700">
          <div className="flex flex-col">
            <span className="font-medium text-lg">{item.name}</span>
            <span className="text-xs text-gray-400">
              ID: {item.id} • Criado em: {item.createdAt.toLocaleDateString("pt-BR")}
            </span>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <Link
              href={`/items/${item.id}/edit`}
              className="bg-amber-500 hover:bg-amber-600 text-black px-3 py-1 rounded text-sm font-medium transition-colors">
              Editar
            </Link>
            <button
              disabled={isPending}
              onClick={() => {
                startTransition(async () => {
                  await deleteItemAction(item.id)
                })
              }}
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm disabled:opacity-50 transition-colors">
              Excluir
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
