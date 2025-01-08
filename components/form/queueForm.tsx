'use client'
import { useState } from "react";
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Button } from "../ui/button";
import { useQueueStore } from "@/store/queue.store";

export const QueueForm = () => {
    const [urlSSO, setUrlSSO] = useState<string>("https://testidentityapi.logiztikalliance.com/apiIdentitySSO/Account/LoginTarjeta");
    const [idUsuario, setIdUsuario] = useState<string>("");
    const [isLoad, setIsLoad] = useState<boolean>(false);
    const setToken = useQueueStore(state => state.setToken);

    const getToken = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "cedula": "123",
            "idUsuario": idUsuario
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow" as RequestRedirect
        };
        setIsLoad(true);
        fetch(urlSSO, requestOptions)
            .then((response) => response.json())
            .then((result) => {
                const token = result?.objetoADeserializar.token ?? "";
                setToken(token);
            })
            .catch((error) => alert(error))
            .finally(() => setIsLoad(false))
    }


    return (
        <div className="w-full">
            <div className="space-y-1">
                <Label htmlFor="tittle"
                    className="text-sm font-semibold"
                >URL SSO:</Label>
                <Input
                    placeholder="Ingrese la url del SSO para obtener el token"
                    onChange={(e) => setUrlSSO(e.target.value)}
                    value={urlSSO}
                />
            </div>
            <div className="space-y-1">
                <Label htmlFor="tittle"
                    className="text-sm font-semibold"
                >Id Usuario:</Label>
                <Input
                    placeholder="Ingrese el id del usuario para obtener el token"
                    onChange={(e) => setIdUsuario(e.target.value)}
                    value={idUsuario}
                />
            </div>
            <div
                className="pt-4"
            >
                <Button
                    onClick={getToken}
                    disabled={isLoad}
                    className="w-full"
                >
                    Generar token
                </Button>
            </div>
        </div>
    )
}