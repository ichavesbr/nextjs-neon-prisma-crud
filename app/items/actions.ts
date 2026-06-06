"use server"

import { prisma } from "@/app/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

type ActionState = {
  error: string | null
  success: boolean
}

// CREATE
export async function createItemAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const name = formData.get("name") as string

  if (!name || name.trim().length < 3) {
    return { error: "O nome precisa ter pelo menos 3 caracteres.", success: false }
  }

  try {
    await prisma.item.create({ data: { name } })
    revalidatePath("/items")
    return { error: null, success: true }
  } catch {
    return { error: "Erro ao salvar dados no Neon PostgreSQL.", success: false }
  }
}

// UPDATE
export async function updateItemAction(id: string, prevState: ActionState, formData: FormData): Promise<ActionState> {
  const name = formData.get("name") as string

  if (!name || name.trim().length < 3) {
    return { error: "O nome precisa ter pelo menos 3 caracteres.", success: false }
  }

  try {
    await prisma.item.update({
      where: { id },
      data: { name },
    })
  } catch {
    return { error: "Erro ao atualizar dados no Neon PostgreSQL.", success: false }
  }

  revalidatePath("/items")
  redirect("/items")
}

// DELETE
export async function deleteItemAction(id: string): Promise<void> {
  try {
    await prisma.item.delete({ where: { id } })
    revalidatePath("/items")
  } catch {
    console.error("Erro ao deletar item no banco de dados.")
  }
}
