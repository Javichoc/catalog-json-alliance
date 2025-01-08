'use client'
import { useQueueStore } from "@/store/queue.store";
import { Button } from "./ui/button";

export const QueuePreview = () => {
    const queue = useQueueStore(state => state);
    const data = JSON.parse(queue.jsonMessage)
    const data1 = data.content.html.slice(0, 20) + '...';
    const data2 = { ...data, content: { html: data1 } };

    const json = { ...queue, token: queue.token.slice(0, 30) + '...'  ,jsonMessage: data2 };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(JSON.stringify(queue, null, 2));
            alert("Copied json queue to clipboard");
        } catch (err) {
            console.error("Failed to copy to clipboard:", err);
        }
    };
    return (
        <div>
            <div className="w-full bg-gray-100 rounded-lg mt-8">
                <code>
                    <pre>
                        {JSON.stringify(json, null, 2)}
                    </pre>
                </code>
            </div>
            <div
                className="pt-6"
            >
                <div className="grid w-full gap-1.5">
                    <Button
                        onClick={copyToClipboard}
                    >Copiar Json Queue</Button>
                </div>
            </div>
        </div>
    )
}