"use client"

import { useState, useActionState, useEffect, useTransition } from "react"
import { deleteItemAction, updateItemAction } from "../actions"

type Item = {
  id: string
  name: string
}

export function ItemList({ items }: { items: Item[] }) {
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <ul className="space-y-2 max-w-sm">
      {items.map(item => {
        const isEditing = editingId === item.id

        return (
          <li key={item.id} className="p-3 bg-gray-800 border border-gray-700 rounded-md min-h-13.5 flex items-center">
            {isEditing ? (
              <InlineEditForm item={item} onClose={() => setEditingId(null)} />
            ) : (
              <div className="flex justify-between items-center w-full">
                <span className="text-white">{item.name}</span>
                <div className="flex gap-3 text-sm">
                  <button
                    onClick={() => setEditingId(item.id)}
                    className="text-blue-400 hover:text-blue-300 font-medium">
                    Editar
                  </button>

                  <DeleteButton itemId={item.id} />
                </div>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function DeleteButton({ itemId }: { itemId: string }) {
  const [isPending, startDeleteTransition] = useTransition()

  const handleDelete = () => {
    startDeleteTransition(async () => {
      await deleteItemAction(itemId)
    })
  }

  return (
    <button
      disabled={isPending}
      onClick={handleDelete}
      className="text-red-400 hover:text-red-300 font-medium disabled:opacity-50">
      {isPending ? "Excluindo..." : "Excluir"}
    </button>
  )
}

function InlineEditForm({ item, onClose }: { item: Item; onClose: () => void }) {
  const updateActionWithId = updateItemAction.bind(null, item.id)
  const [state, formAction, isPending] = useActionState(updateActionWithId, {
    error: null,
    success: false,
  })

  useEffect(() => {
    if (state.success) {
      onClose()
    }
  }, [state.success, onClose])

  return (
    <form action={formAction} className="w-full">
      <div className="flex gap-2 items-center w-full">
        <input
          type="text"
          name="name"
          defaultValue={item.name}
          autoFocus
          className="border px-2 py-1 rounded flex-1 text-black bg-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={isPending}
          className="text-green-400 hover:text-green-300 text-sm font-medium disabled:opacity-50">
          {isPending ? "..." : "Salvar"}
        </button>
        <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-300 text-sm font-medium">
          X
        </button>
      </div>
      {state?.error && <p className="text-red-500 text-xs mt-1 font-medium">{state.error}</p>}
    </form>
  )
}
