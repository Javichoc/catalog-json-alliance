'use client'
import { X } from "lucide-react"
import { useState } from "react"
import { useCatalogStore } from "@/store/catalog.store"
import { Input } from "./ui/input"
import { Field } from "./formSection"

const SPLIT = /[\s,;]+/

export const RecipientsField = () => {
    const idUsers = useCatalogStore(s => s.idUsers)
    const setCatalog = useCatalogStore(s => s.setCatalog)
    const [draft, setDraft] = useState("")

    const commit = (text: string) => {
        const ids = text.split(SPLIT).map(s => s.trim()).filter(Boolean)
        if (ids.length) setCatalog({ idUsers: Array.from(new Set([...idUsers, ...ids])) })
        setDraft("")
    }

    return (
        <Field
            id="idUsers"
            label="IDs de destinatarios"
            required
            help="Escribe o pega uno o más IDs de usuario. Sepáralos con comas, espacios o saltos de línea y luego presiona Enter."
        >
            <Input
                id="idUsers"
                aria-describedby="idUsers-help"
                placeholder="Por ejemplo: 1001, 1002, 1003"
                value={draft}
                onChange={(e) => {
                    const v = e.target.value
                    // A separator typed or pasted commits everything before it.
                    if (SPLIT.test(v)) commit(v); else setDraft(v)
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter") { e.preventDefault(); commit(draft) }
                    if (e.key === "Backspace" && !draft && idUsers.length) setCatalog({ idUsers: idUsers.slice(0, -1) })
                }}
                onBlur={() => commit(draft)}
            />
            <p className="text-sm font-semibold" aria-live="polite">
                {idUsers.length === 0 ? "Aún no hay destinatarios" : `${idUsers.length} destinatario${idUsers.length === 1 ? "" : "s"}`}
            </p>
            {idUsers.length > 0 && (
                <ul className="flex max-h-32 flex-wrap gap-1.5 overflow-y-auto">
                    {idUsers.map(id => (
                        <li key={id} className="flex items-center gap-1 rounded-full bg-accent py-0.5 pl-3 pr-1 text-sm text-accent-foreground">
                            {id}
                            <button
                                type="button"
                                aria-label={`Quitar destinatario ${id}`}
                                onClick={() => setCatalog({ idUsers: idUsers.filter(u => u !== id) })}
                                className="rounded-full p-0.5 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <X className="size-3.5" aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </Field>
    )
}
