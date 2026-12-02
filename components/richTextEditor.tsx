'use client'
import { Bold, Italic, Link as LinkIcon, List } from "lucide-react"
import { useEffect, useRef } from "react"
import { useCatalogStore } from "@/store/catalog.store"
import { Button } from "./ui/button"

const TOOLS = [
    { label: "Negrita", Icon: Bold, run: () => document.execCommand("bold") },
    { label: "Cursiva", Icon: Italic, run: () => document.execCommand("italic") },
    {
        label: "Agregar enlace", Icon: LinkIcon, run: () => {
            const url = window.prompt("Dirección del enlace (que empiece con https://)")?.trim()
            if (url && /^https?:\/\//i.test(url)) document.execCommand("createLink", false, url)
        },
    },
    { label: "Lista con viñetas", Icon: List, run: () => document.execCommand("insertUnorderedList") },
]

interface Props {
    id: string
    labelId: string
    describedBy?: string
}

// Visual editor; writes content.html to the catalog store (same shape as the old textarea).
export const RichTextEditor = ({ id, labelId, describedBy }: Props) => {
    const html = useCatalogStore(s => s.content.html)
    const setCatalog = useCatalogStore(s => s.setCatalog)
    const ref = useRef<HTMLDivElement>(null)

    // Reflect external changes (e.g. the raw HTML box in Advanced) without clobbering the caret while typing.
    useEffect(() => {
        if (ref.current && ref.current.innerHTML !== html) ref.current.innerHTML = html
    }, [html])

    const sync = () => {
        const el = ref.current
        if (!el) return
        if (!el.textContent) el.innerHTML = "" // drop the stray <br> so the placeholder and "required" check work
        setCatalog({ content: { html: el.innerHTML } })
    }

    return (
        <div className="rounded-md border border-input focus-within:ring-2 focus-within:ring-ring">
            <div role="toolbar" aria-label="Formato de texto" className="flex gap-1 border-b p-1">
                {TOOLS.map(({ label, Icon, run }) => (
                    <Button
                        key={label}
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={label}
                        title={label}
                        onMouseDown={(e) => e.preventDefault()} // keep the text selection
                        onClick={() => { ref.current?.focus(); run(); sync() }}
                    >
                        <Icon aria-hidden="true" />
                    </Button>
                ))}
            </div>
            <div
                id={id}
                ref={ref}
                role="textbox"
                aria-multiline="true"
                aria-required="true"
                aria-labelledby={labelId}
                aria-describedby={describedBy}
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Escribe tu mensaje aquí..."
                onInput={sync}
                onPaste={(e) => {
                    // Pasted content is reduced to plain text so no foreign styles or scripts get in.
                    e.preventDefault()
                    document.execCommand("insertText", false, e.clipboardData.getData("text/plain"))
                }}
                onDrop={(e) => e.preventDefault()}
                className="min-h-48 max-h-96 overflow-y-auto px-3 py-2 text-sm focus:outline-none [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 empty:before:text-muted-foreground empty:before:content-[attr(data-placeholder)]"
            />
        </div>
    )
}
