'use client'
import { useEffect, useState } from "react"
import { useCatalogStore } from "@/store/catalog.store"
import { AdvancedSection, Field, FormSection } from "./formSection"
import { ContentField } from "./contentField"
import { NotificationAdvanced } from "./notificationAdvanced"
import { RecipientsField } from "./recipientsField"
import { SendPanel } from "./sendPanel"
import { Input } from "./ui/input"

export const NotificationForm = () => {
    const title = useCatalogStore(s => s.title)
    const description = useCatalogStore(s => s.description)
    const setCatalog = useCatalogStore(s => s.setCatalog)
    const [idUsuario, setIdUsuario] = useState("")

    // The access user is also the author: createdBy and modifiedBy always mirror it.
    useEffect(() => { setCatalog({ createdBy: idUsuario.trim(), modifiedBy: idUsuario.trim() }) }, [idUsuario, setCatalog])

    return (
        <div className="space-y-4">
            <FormSection step={1} title="Quién la recibe">
                <RecipientsField />
            </FormSection>
            <FormSection step={2} title="Escribe tu mensaje">
                <Field id="title" label="Título" required help="Se muestra en la parte superior de la notificación en el buzón.">
                    <Input id="title" aria-describedby="title-help" aria-required="true" value={title} onChange={(e) => setCatalog({ title: e.target.value })} />
                </Field>
                <Field id="description" label="Descripción breve" help="Una línea corta que resume el mensaje.">
                    <Input id="description" aria-describedby="description-help" value={description} onChange={(e) => setCatalog({ description: e.target.value })} />
                </Field>
                <ContentField />
            </FormSection>
            <FormSection step={3} title="Enviar">
                <SendPanel idUsuario={idUsuario} setIdUsuario={setIdUsuario} />
            </FormSection>
            <AdvancedSection>
                <NotificationAdvanced />
            </AdvancedSection>
        </div>
    )
}
