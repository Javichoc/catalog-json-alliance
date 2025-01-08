'use client';
import { useCatalogStore } from "@/store/catalog.store";
import { Card, CardContent } from "./ui/card";

export const HtmlPreview = () => {
    const store = useCatalogStore(state => state);
    /* const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(JSON.stringify(store, null, 2));
            alert("Copied to clipboard");
        } catch (err) {
            console.error("Failed to copy to clipboard:", err);
        }
    }; */
    return (
        <Card>
            <CardContent
                className="pt-5"
            >
                <div
                    className="w-full"
                    dangerouslySetInnerHTML={{ __html: store.content.html }}
                />
            </CardContent>
        </Card>
    )
}