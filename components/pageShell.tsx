import { AppFooter } from "./appFooter"
import { AppHeader } from "./appHeader"

interface Props {
    title: string
    form: React.ReactNode
    preview: React.ReactNode
}

export const PageShell = ({ title, form, preview }: Props) => (
    <div className="flex min-h-svh flex-col bg-muted">
        <AppHeader />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
            <h1 className="mb-4 text-2xl font-semibold tracking-tight">{title}</h1>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start">
                <section aria-label="Editor" className="min-w-0">{form}</section>
                <section aria-label="Vista previa del teléfono en vivo" className="min-w-0 lg:sticky lg:top-4">{preview}</section>
            </div>
        </main>
        <AppFooter />
    </div>
)
