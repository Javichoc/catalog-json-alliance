'use client'
import { useState } from "react";
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Button } from "./ui/button";
import { useQueueStore } from "@/store/queue.store";

export const SendQueue = () => {
    const [urlApiQueue, setUrlApiQueue] = useState<string>("https://testpubapi.logiztikalliance.com/ChangeTrafficAwbEvent");
    const queue = useQueueStore(state => state);

    const handleSendQueue = () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "queueIdentifier": queue.queueIdentifier,
            "token": queue.token,
            "jsonMessage": queue.jsonMessage
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow" as RequestRedirect
        };

        fetch(urlApiQueue, requestOptions)
            .then((response) => response.text())
            .then((result) => {
                console.log(result)
                alert("Queue sent successfully: " + result)
            }
            )
            .catch((error) => {
                console.error(error)
                alert("Error sending queue: " + error)

            });
    }


    return (
        <div className="w-full pt-6">
            <div className="space-y-1">
                <Label htmlFor="tittle"
                    className="text-sm font-semibold"
                >URL Api Queue:</Label>
                <Input
                    placeholder="Ingrese la url del api queue para enviar la notificación"
                    onChange={(e) => setUrlApiQueue(e.target.value)}
                    value={urlApiQueue}
                />
            </div>
            <div
                className="pt-4"
            >
                <Button
                    onClick={handleSendQueue}
                    className="w-full"
                >
                    Send Queue
                </Button>
            </div>
        </div>
    )
}