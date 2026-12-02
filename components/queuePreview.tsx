'use client'
import { Check, Copy } from "lucide-react";
import { useCatalogStore } from "@/store/catalog.store";
import { useQueueStore } from "@/store/queue.store";
import { useActiveEnvironment } from "@/store/environment.store";
import { Button } from "./ui/button";
import { StatusMessage } from "./ui/status-message";
import { useCopy } from "@/lib/use-copy";

// Shows the payload that Send will post, built live from the catalog (not from a tab-synced copy).
export const QueuePreview = () => {
    const catalog = useCatalogStore(state => state);
    const token = useQueueStore(state => state.token);
    const { queueIdentifier } = useActiveEnvironment();
    const { copied, error, copy } = useCopy();
    const jsonMessage = JSON.stringify(catalog, null, 2);
    const payload = { queueIdentifier, token, jsonMessage };
    const shown = {
        ...payload,
        token: token ? token.slice(0, 30) + '...' : "",
        jsonMessage: JSON.stringify({ ...catalog, content: { html: catalog.content.html.slice(0, 20) + '...' } }, null, 2),
    };

    return (
        <div className="space-y-3">
            <div className="w-full overflow-x-auto rounded-lg bg-muted p-3">
                <pre className="text-xs">
                    {JSON.stringify(shown, null, 2)}
                </pre>
            </div>
            <Button className="w-full" onClick={() => copy(JSON.stringify(payload, null, 2))}>
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                {copied ? "¡Copiado!" : "Copiar JSON de la cola"}
            </Button>
            <StatusMessage status={error ? { kind: "error", message: error } : null} />
        </div>
    )
}
