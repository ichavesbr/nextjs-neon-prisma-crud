import { Suspense } from "react"
import { prisma } from "@/app/lib/prisma"
import { ItemForm } from "./components/item-form"
import { ItemList } from "./components/item-list"

async function AsyncDataLoader() {
  const items = await prisma.item.findMany({ orderBy: { createdAt: "desc" } })

  if (items.length === 0) {
    return <p className="text-gray-400">Nenhum registro encontrado no banco de dados.</p>
  }

  return <ItemList items={items} />
}

export default async function ItemsPage() {
  return (
    <main className="p-8 max-w-2xl mx-auto min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-white">CRUD Em Tela Única Next.js 16</h1>

      <div className="mb-8 p-4 bg-gray-900 rounded-lg border border-gray-800">
        <h2 className="text-lg font-semibold mb-3 text-gray-200">Criar Novo Item</h2>
        <ItemForm />
      </div>

      <h2 className="text-xl font-semibold mb-4 text-gray-200">Itens Cadastrados</h2>

      <Suspense fallback={<p className="text-blue-500 animate-pulse">Carregando dados...</p>}>
        <AsyncDataLoader />
      </Suspense>
    </main>
  )
}
