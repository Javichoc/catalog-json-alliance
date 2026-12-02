import { useCatalogStore } from "@/store/catalog.store"

// Same JSON that was exported/queued before: the catalog data fields, 2-space indented.
export const buildJsonMessage = () => JSON.stringify(useCatalogStore.getState(), null, 2)

export const requestToken = async (ssoUrl: string, idUsuario: string): Promise<string> => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    const raw = JSON.stringify({
        "cedula": "123",
        "idUsuario": idUsuario
    });
    const response = await fetch(ssoUrl, { method: "POST", headers: myHeaders, body: raw, redirect: "follow" });
    if (!response.ok) throw new Error(`Falló la solicitud de SSO (HTTP ${response.status})`);
    const result = await response.json();
    const token: string = result?.objetoADeserializar?.token ?? "";
    if (!token) throw new Error("La respuesta de SSO no contenía un token.");
    return token;
}

export const postQueue = async (p: { url: string; queueIdentifier: string; token: string; jsonMessage: string }) => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    const raw = JSON.stringify({
        "queueIdentifier": p.queueIdentifier,
        "token": p.token,
        "jsonMessage": p.jsonMessage
    });
    const response = await fetch(p.url, { method: "POST", headers: myHeaders, body: raw, redirect: "follow" });
    return { ok: response.ok, status: response.status, text: await response.text() };
}
