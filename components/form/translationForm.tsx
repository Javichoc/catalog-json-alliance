'use client'
import { useState } from "react"
import { Copy, ImageIcon, ImageOff, MousePointerClick, Palette, Type, X } from "lucide-react"
import { Languages, Translation, useBannerStore } from "@/store/banner.store"
import { Field, FormSection } from "../formSection"
import { Button } from "../ui/button"
import { Input } from "../ui/input"

interface Props {
    lang: Languages
}

type Group = "background" | "buttonLink" | undefined

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i
// Native color inputs only accept #rrggbb; expand #rgb and fall back to black otherwise.
const toPickerValue = (v: string) => {
    if (/^#[0-9a-f]{6}$/i.test(v)) return v
    if (/^#[0-9a-f]{3}$/i.test(v)) return `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}`
    return "#000000"
}

// Remounted via key when the URL changes, so the error state resets itself.
const ImagePreview = ({ src }: { src: string }) => {
    const [failed, setFailed] = useState(false)
    return (
        <div className="flex min-h-40 items-center justify-center overflow-hidden rounded-lg border bg-muted/40">
            {!src ? (
                <p className="flex flex-col items-center gap-2 p-6 text-sm text-muted-foreground">
                    <ImageIcon className="size-8" aria-hidden="true" />
                    Aún no hay imagen
                </p>
            ) : failed ? (
                <p role="status" className="flex flex-col items-center gap-2 p-6 text-sm text-destructive">
                    <ImageOff className="size-8" aria-hidden="true" />
                    No se pudo cargar la imagen
                </p>
            ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="Vista previa de la imagen del banner" className="max-h-64 w-full object-contain" onError={() => setFailed(true)} />
            )}
        </div>
    )
}

export const TranslationForm = ({ lang }: Props) => {
    const translations = useBannerStore(state => state.translations);
    const setTranslation = useBannerStore(state => state.setTranslation);
    const translation = translations.find(t => t.lang === lang)
    const { title, titleColor, description, descriptionColor } = translation ?? {}
    const { imageSrc, baseColor } = translation?.background ?? {}
    const { text, link, backgroundColor, borderColor, textColor } = translation?.buttonLink ?? {}

    // Immutable update of one field, either top-level or inside a nested group.
    const set = (group: Group, name: string, value: string) => {
        if (!translation) return
        const next: Translation = group
            ? { ...translation, [group]: { ...translation[group], [name]: value } }
            : { ...translation, [name]: value }
        setTranslation(translations.map(t => (t.lang === lang ? next : t)))
    }
    const update = (group: Group) => (e: React.ChangeEvent<HTMLInputElement>) => set(group, e.target.name, e.target.value)

    const copyImageToOthers = () =>
        setTranslation(translations.map(t => ({ ...t, background: { ...t.background, imageSrc: imageSrc ?? "" } })))

    const field = (group: Group, name: string, label: string, help: string, value?: string, required?: boolean) => {
        const id = `${lang}-${name}`
        return (
            <Field id={id} label={label} help={help} required={required}>
                <Input id={id} name={name} aria-describedby={`${id}-help`} value={value ?? ""} onChange={update(group)} />
            </Field>
        )
    }

    const colorField = (group: Group, name: string, label: string, help: string, value = "") => {
        const id = `${lang}-${name}`
        const invalid = value !== "" && !HEX.test(value)
        return (
            <Field id={id} label={label} help={help}>
                <div className="flex items-center gap-2">
                    <input
                        type="color"
                        aria-label={`Elegir ${label.toLowerCase()}`}
                        value={toPickerValue(value)}
                        onChange={(e) => set(group, name, e.target.value)}
                        className="size-9 shrink-0 cursor-pointer rounded-md border bg-transparent p-0.5"
                    />
                    <Input id={id} name={name} placeholder="#034430" aria-describedby={`${id}-help`} aria-invalid={invalid} value={value} onChange={update(group)} />
                </div>
                {invalid && <p role="alert" className="text-xs text-destructive">Usa un código hexadecimal válido, por ejemplo #034430.</p>}
            </Field>
        )
    }

    return (
        <div className="w-full space-y-4">
            <FormSection step={1} title={<><ImageIcon className="size-4" aria-hidden="true" />Imagen del banner</>} hint="Es lo más importante: la imagen que se ve en el banner.">
                <Field id={`${lang}-imageSrc`} label="Dirección de la imagen" help="Pega la dirección web (URL) de la imagen.">
                    <Input id={`${lang}-imageSrc`} name="imageSrc" type="url" placeholder="https://..." aria-describedby={`${lang}-imageSrc-help`} value={imageSrc ?? ""} onChange={update("background")} />
                </Field>
                <ImagePreview key={imageSrc} src={imageSrc ?? ""} />
                <div className="flex flex-wrap gap-2">
                    <Button type="button" variant="outline" size="sm" disabled={!imageSrc} onClick={() => set("background", "imageSrc", "")}>
                        <X className="size-4" aria-hidden="true" />Limpiar
                    </Button>
                    <Button type="button" variant="outline" size="sm" disabled={!imageSrc} onClick={copyImageToOthers}>
                        <Copy className="size-4" aria-hidden="true" />Copiar a otros idiomas
                    </Button>
                </div>
            </FormSection>
            <FormSection step={2} title={<><Type className="size-4" aria-hidden="true" />Texto</>} hint="Lo que dice el banner.">
                {field(undefined, "title", "Titular", "El texto grande del banner.", title, true)}
                {field(undefined, "description", "Texto de apoyo", "Una línea corta debajo del titular.", description)}
            </FormSection>
            <FormSection step={3} title={<><MousePointerClick className="size-4" aria-hidden="true" />Botón</>} hint="El botón que las personas pueden tocar.">
                {field("buttonLink", "text", "Texto del botón", "Lo que dice el botón.", text)}
                {field("buttonLink", "link", "Enlace del botón", "La dirección web que abre el botón.", link)}
            </FormSection>
            <FormSection step={4} title={<><Palette className="size-4" aria-hidden="true" />Colores</>} hint="Elige un color o escribe su código hexadecimal, por ejemplo #034430.">
                <div className="grid gap-4 sm:grid-cols-2">
                    {colorField(undefined, "titleColor", "Color del titular", "Color del texto del titular.", titleColor)}
                    {colorField(undefined, "descriptionColor", "Color del texto de apoyo", "Color de la línea debajo del titular.", descriptionColor)}
                    {colorField("background", "baseColor", "Color de fondo", "Se muestra detrás de la imagen o si no carga.", baseColor)}
                    {colorField("buttonLink", "backgroundColor", "Color del botón", "Color de relleno del botón.", backgroundColor)}
                    {colorField("buttonLink", "borderColor", "Color del borde del botón", "Color del contorno del botón.", borderColor)}
                    {colorField("buttonLink", "textColor", "Color del texto del botón", "Color de las palabras del botón.", textColor)}
                </div>
            </FormSection>
        </div>
    )
}
