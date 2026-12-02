'use client'
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Button } from "./ui/button";
import { useEnvironmentStore } from "@/store/environment.store";

const EMPTY = { name: "", ssoUrl: "", queueUrl: "", queueIdentifier: "" };

const isHttpUrl = (value: string) => {
    try {
        return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
        return false;
    }
}

export const EnvironmentManager = () => {
    const { environments, activeId, setActiveId, saveEnvironment, deleteEnvironment } = useEnvironmentStore();
    const [editingId, setEditingId] = useState<string | undefined>();
    const [form, setForm] = useState(EMPTY);
    const [open, setOpen] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        useEnvironmentStore.persist.rehydrate();
    }, []);

    const startEdit = (id?: string) => {
        const env = environments.find((e) => e.id === id);
        setEditingId(id);
        setForm(env ? { name: env.name, ssoUrl: env.ssoUrl, queueUrl: env.queueUrl, queueIdentifier: env.queueIdentifier } : EMPTY);
        setError("");
        setOpen(true);
    }

    const handleSave = () => {
        const data = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()])) as typeof EMPTY;
        if (!data.name) return setError("El nombre es obligatorio.");
        if (!isHttpUrl(data.ssoUrl) || !isHttpUrl(data.queueUrl)) return setError("La URL de SSO y la URL de la cola deben ser URLs http(s) válidas.");
        saveEnvironment({ ...data, id: editingId });
        setOpen(false);
    }

    const fields: [keyof typeof EMPTY, string][] = [
        ["name", "Nombre:"], ["ssoUrl", "URL SSO:"], ["queueUrl", "URL de la API de cola:"], ["queueIdentifier", "Identificador de cola (opcional):"],
    ];

    return (
        <div className="w-full space-y-2">
            <Label htmlFor="environment" className="text-sm font-semibold">Entorno</Label>
            <p className="text-xs text-muted-foreground">Destino de envío de la notificación. Usa Test mientras practicas.</p>
            <div className="flex flex-wrap gap-2">
                <select
                    id="environment"
                    value={activeId}
                    onChange={(e) => setActiveId(e.target.value)}
                    className="h-9 flex-1 rounded-md border border-input bg-transparent px-3 text-sm"
                >
                    {environments.map((env) => <option key={env.id} value={env.id}>{env.name}</option>)}
                </select>
                <Button variant="outline" size="sm" onClick={() => startEdit(activeId)}><Pencil className="size-4" aria-hidden="true" />Editar</Button>
                <Button size="sm" onClick={() => startEdit()}><Plus className="size-4" aria-hidden="true" />Nuevo</Button>
                <Button
                    variant="outline"
                    size="sm"
                    className="border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive"
                    disabled={environments.length <= 1}
                    onClick={() => confirm("¿Eliminar este entorno?") && deleteEnvironment(activeId)}
                >
                    <Trash2 className="size-4" aria-hidden="true" />
                    Eliminar
                </Button>
            </div>
            {open && (
                <div className="space-y-2 rounded-md border p-3">
                    {fields.map(([key, label]) => (
                        <div key={key} className="space-y-1">
                            <Label htmlFor={`env-${key}`} className="text-sm font-semibold">{label}</Label>
                            <Input
                                id={`env-${key}`}
                                value={form[key]}
                                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                            />
                        </div>
                    ))}
                    {error && <p className="text-sm text-destructive">{error}</p>}
                    <div className="flex gap-2">
                        <Button onClick={handleSave}>Guardar</Button>
                        <Button variant="outline" size="sm" onClick={() => setOpen(false)}>Cancelar</Button>
                    </div>
                </div>
            )}
        </div>
    )
}
