'use client'

import { useCatalogStore } from "@/store/catalog.store";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

export const JsonPreview = () => {
    const store = useCatalogStore(state => state);
    const html = store.content.html.slice(0, 20) + '...';
    const json = { ...store, content: { html } };
    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(JSON.stringify(store, null, 2));
            alert("Copied to clipboard");
        } catch (err) {
            console.error("Failed to copy to clipboard:", err);
        }
    };
    return (
        <Card
            className="bg-gray-950"
        >
            <CardContent className="pt-5"
            >
                <div
                    className="space-y-4"
                >
                    <pre
                        className="text-white">
                        <code
                            color="white"
                        >
                            {JSON.stringify(json, null, 2)}
                        </code>
                    </pre>
                    <div>
                        <Button
                            className="p-2 rounded-md w-full"
                            onClick={copyToClipboard}
                            variant='outline'
                        >
                            Copy to clipboard
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}