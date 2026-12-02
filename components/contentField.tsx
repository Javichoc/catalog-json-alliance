'use client'
import { useState } from "react"
import { useCatalogStore } from "@/store/catalog.store"
import { RichTextEditor } from "./richTextEditor"
import { Textarea } from "./ui/textarea"

type Mode = "visual" | "html"

// Markup the visual editor may drop or rewrite (also keeps scripts/handlers out of the editable DOM).
const ADVANCED = /<(style|table|script|html|body|head|img|iframe|object|embed|svg|link|meta)\b|\son\w+\s*=/i

const tabClass = (on: boolean) =>
    `rounded-md px-3 py-1 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 ${on ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`

export const ContentField = () => {
    const html = useCatalogStore(s => s.content.html)
    const setCatalog = useCatalogStore(s => s.setCatalog)
    // HTML is the primary mode; Visual is an optional helper for simple content.
    const [mode, setMode] = useState<Mode>("html")
    const advanced = ADVANCED.test(html)

    return (
        <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span id="content-label" className="text-sm font-semibold">
                    Contenido del mensaje<span className="ml-1 text-destructive" aria-hidden="true">*</span><span className="sr-only"> (obligatorio)</span>
                </span>
                <div role="group" aria-label="Modo de edición" className="flex gap-1">
                    <button type="button" aria-pressed={mode === "html"} onClick={() => setMode("html")} className={tabClass(mode === "html")}>HTML</button>
                    <button type="button" aria-pressed={mode === "visual"} disabled={advanced} onClick={() => setMode("visual")} className={tabClass(mode === "visual")}>Visual</button>
                </div>
            </div>
            {advanced && (
                <p role="status" className="text-sm text-muted-foreground">Este HTML tiene formato avanzado, por lo que el modo Visual está desactivado para no perderlo.</p>
            )}
            {mode === "visual" && !advanced ? (
                <RichTextEditor id="content" labelId="content-label" describedBy="content-help" />
            ) : (
                <Textarea
                    id="content"
                    aria-labelledby="content-label"
                    aria-describedby="content-help"
                    aria-required="true"
                    spellCheck={false}
                    className="min-h-48 font-mono text-xs"
                    value={html}
                    // Stored exactly as typed or pasted: no sanitizing.
                    onChange={(e) => setCatalog({ content: { html: e.target.value } })}
                />
            )}
            <p id="content-help" className="text-xs text-muted-foreground">
                Pega o escribe el HTML de tu mensaje; se conserva exactamente como lo escribas. Cambia a Visual para texto simple con negrita, cursiva, enlaces y listas. El teléfono de la derecha se actualiza mientras escribes.
            </p>
        </div>
    )
}
