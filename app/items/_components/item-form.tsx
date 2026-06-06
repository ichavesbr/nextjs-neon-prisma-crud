"use client"

import { useActionState, useRef, useEffect } from "react"
import { createItemAction } from "../actions"
import { SubmitButton } from "./submit-button"

export function ItemForm() {
  const [state, formAction] = useActionState(createItemAction, { error: null, success: false })
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset()
    }
  }, [state])

  return (
    <form action={formAction} ref={formRef} className="flex flex-col gap-2 max-w-sm mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          name="name"
          placeholder="Nome do registro"
          className="border p-2 rounded flex-1 text-black bg-white outline-none focus:ring-2 focus:ring-blue-500"
        />
        <SubmitButton />
      </div>
      {state?.error && <p className="text-red-500 text-sm font-medium">{state.error}</p>}
    </form>
  )
}
