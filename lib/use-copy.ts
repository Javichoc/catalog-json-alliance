'use client'
import { useCallback, useEffect, useRef, useState } from "react"

// Copies text and exposes a short-lived `copied` flag, or an `error` message if the clipboard is unavailable.
export const useCopy = () => {
    const [copied, setCopied] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

    useEffect(() => () => clearTimeout(timer.current), [])

    const copy = useCallback(async (text: string) => {
        clearTimeout(timer.current)
        try {
            await navigator.clipboard.writeText(text)
            setError(null)
            setCopied(true)
            timer.current = setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
            setError("No se pudo copiar al portapapeles.")
        }
    }, [])

    return { copied, error, copy }
}
