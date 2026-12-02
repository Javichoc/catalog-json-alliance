'use client'
import { Check, Copy } from "lucide-react";
import { useBannerStore } from "@/store/banner.store";
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button";
import { StatusMessage } from "./ui/status-message";
import { useCopy } from "@/lib/use-copy";

export const PreviewJsonBanner = () => {
    const state = useBannerStore(state => state);
    const { copied, error, copy } = useCopy();
    const json = {
        active: state.active,
        translations: state.translations
    }

    return (
        <div className="w-full space-y-2">
            <Button
                className="p-2 rounded-md w-full"
                onClick={() => copy(JSON.stringify(json, null, 2))}
            >
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                {copied ? "¡Copiado!" : "Copiar al portapapeles"}
            </Button>
            <StatusMessage status={error ? { kind: "error", message: error } : null} />
            <Card className="border-[#2C5446] bg-[#021F17]">
                <CardContent className="pt-4">
                    <pre className="overflow-x-auto text-sm text-white">
                        {JSON.stringify(json, null, 2)}
                    </pre>
                </CardContent>
            </Card>
        </div>
    )
}
