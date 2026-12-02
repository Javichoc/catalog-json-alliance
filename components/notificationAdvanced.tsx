'use client'
import { useActiveEnvironment } from "@/store/environment.store"
import { useQueueStore } from "@/store/queue.store"
import { JsonPreview } from "./jsonPreview"
import { QueuePreview } from "./queuePreview"

// "type" and "note" are fixed by the catalog store defaults; "createdBy"/"modifiedBy" follow the access user (see NotificationForm).
export const NotificationAdvanced = () => {
    const token = useQueueStore(s => s.token)
    const env = useActiveEnvironment()

    return (
        <>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 break-all text-xs">
                <dt className="font-semibold">Token de acceso</dt>
                <dd>{token ? `${token.slice(0, 12)}… (listo)` : "Aún no solicitado. Se solicita automáticamente al enviar."}</dd>
                <dt className="font-semibold">Identificador de cola</dt>
                <dd>{env.queueIdentifier}</dd>
                <dt className="font-semibold">URL de acceso</dt>
                <dd>{env.ssoUrl}</dd>
                <dt className="font-semibold">URL de la cola</dt>
                <dd>{env.queueUrl}</dd>
            </dl>
            <div className="space-y-2">
                <h3 className="text-sm font-semibold">JSON de la notificación</h3>
                <JsonPreview />
            </div>
            <div className="space-y-2">
                <h3 className="text-sm font-semibold">Contenido de la cola</h3>
                <QueuePreview />
            </div>
        </>
    )
}
