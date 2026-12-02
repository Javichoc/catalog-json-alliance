'use client'
import { Check, Copy } from "lucide-react";

import { useCatalogStore } from "@/store/catalog.store";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { StatusMessage } from "./ui/status-message";
import { useCopy } from "@/lib/use-copy";

export const JsonPreview = () => {
    const store = useCatalogStore(state => state);
    const { copied, error, copy } = useCopy();
    const html = store.content.html.slice(0, 20) + '...';
    const json = { ...store, content: { html } };
    return (
        <Card className="border-[#2C5446] bg-[#021F17]">
            <CardContent className="pt-5">
                <div className="space-y-4">
                    <pre className="overflow-x-auto text-sm text-white">
                        {JSON.stringify(json, null, 2)}
                    </pre>
                    <Button
                        className="w-full rounded-md bg-[#6DA400] p-2 text-[#021F17] hover:bg-[#6DA400]/90"
                        onClick={() => copy(JSON.stringify(store, null, 2))}
                    >
                        {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                        {copied ? "¡Copiado!" : "Copiar al portapapeles"}
                    </Button>
                    <StatusMessage status={error ? { kind: "error", message: error } : null} />
                </div>
            </CardContent>
        </Card>
    )
}
