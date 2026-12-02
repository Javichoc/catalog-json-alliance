'use client'
import { Loader2, Send } from "lucide-react"
import { useEffect, useState } from "react"
import { buildJsonMessage, postQueue, requestToken } from "@/lib/queue-api"
import { useActiveEnvironment } from "@/store/environment.store"
import { useCatalogStore } from "@/store/catalog.store"
import { useQueueStore } from "@/store/queue.store"
import { EnvironmentManager } from "./environmentManager"
import { Field } from "./formSection"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Status, StatusMessage } from "./ui/status-message"

type Step = "idle" | "confirm" | "token" | "sending"

const STEP_TEXT: Partial<Record<Step, string>> = { token: "Obteniendo acceso…", sending: "Enviando…" }

export const SendPanel = ({ idUsuario, setIdUsuario }: { idUsuario: string; setIdUsuario: (v: string) => void }) => {
    const env = useActiveEnvironment()
    const idUsers = useCatalogStore(s => s.idUsers)
    const title = useCatalogStore(s => s.title)
    const html = useCatalogStore(s => s.content.html)
    const setToken = useQueueStore(s => s.setToken)
    const setJsonMessage = useQueueStore(s => s.setJsonMessage)
    const [step, setStep] = useState<Step>("idle")
    const [status, setStatus] = useState<Status | null>(null)

    // A token belongs to one environment and one user: drop it when either changes.
    useEffect(() => { setToken("") }, [env.id, idUsuario, setToken])

    const reason = !idUsers.length ? "Agrega al menos un destinatario (paso 1)."
        : !title.trim() ? "Escribe un título (paso 2)."
        : !html.trim() ? "Escribe el contenido del mensaje (paso 2)."
        : !idUsuario.trim() ? "Escribe tu usuario para generar el acceso."
        : null
    const busy = step === "token" || step === "sending"
    const n = idUsers.length

    const send = async () => {
        setStatus(null)
        try {
            let token = useQueueStore.getState().token
            if (!token) {
                setStep("token")
                token = await requestToken(env.ssoUrl, idUsuario)
                setToken(token)
            }
            setStep("sending")
            const jsonMessage = buildJsonMessage() // always built from the live catalog, never from a tab
            setJsonMessage(jsonMessage)
            const r = await postQueue({ url: env.queueUrl, queueIdentifier: env.queueIdentifier, token, jsonMessage })
            setStatus(r.ok
                ? { kind: "success", message: `Notificación enviada a ${n} destinatario${n === 1 ? "" : "s"}.${r.text ? ` Respuesta del servidor: ${r.text}` : ""}` }
                : { kind: "error", message: `La notificación no se envió (HTTP ${r.status})${r.text ? `: ${r.text}` : "."}` })
        } catch (error) {
            setStatus({ kind: "error", message: `Algo salió mal: ${error instanceof Error ? error.message : String(error)}` })
        } finally {
            setStep("idle")
        }
    }

    return (
        <div className="space-y-4">
            <EnvironmentManager />
            <Field id="idUsuario" label="Usuario para generar el acceso" required help="Tu usuario de Logiztik. Se usa para generar el token de acceso al enviar.">
                <Input id="idUsuario" aria-describedby="idUsuario-help" aria-required="true" autoComplete="off" value={idUsuario} onChange={(e) => setIdUsuario(e.target.value)} />
            </Field>
            <p className="rounded-md bg-muted px-3 py-2 text-sm">
                <span className="font-semibold">Resumen: </span>
                {n} destinatario{n === 1 ? "" : "s"} · {title.trim() ? `"${title.trim()}"` : "aún sin título"} · {env.name}
            </p>
            {reason && <p className="text-sm text-muted-foreground">{reason}</p>}
            {step === "confirm" && !reason ? (
                <div role="alertdialog" aria-label="Confirmar envío" className="space-y-3 rounded-md border-2 border-primary p-3">
                    <p className="text-sm font-semibold">¿Seguro? Se enviará a {n} destinatario{n === 1 ? "" : "s"}</p>
                    <div className="flex gap-2">
                        <Button autoFocus onClick={send}>Confirmar</Button>
                        <Button variant="outline" onClick={() => setStep("idle")}>Cancelar</Button>
                    </div>
                </div>
            ) : (
                <Button className="w-full" size="lg" disabled={busy || Boolean(reason)} onClick={() => { setStatus(null); setStep("confirm") }}>
                    {busy ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
                    Enviar notificación
                </Button>
            )}
            {busy && <p role="status" className="text-sm font-semibold">{STEP_TEXT[step]}</p>}
            <StatusMessage status={status} />
        </div>
    )
}
