import { Label } from "./ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"

interface SectionProps {
    step?: number
    title: React.ReactNode
    hint?: string
    children: React.ReactNode
}

export const FormSection = ({ step, title, hint, children }: SectionProps) => (
    <Card>
        <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
                {step !== undefined && (
                    <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-primary-foreground">{step}</span>
                )}
                {title}
            </CardTitle>
            {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
        </CardHeader>
        <CardContent className="space-y-4">{children}</CardContent>
    </Card>
)

interface FieldProps {
    id: string
    label: string
    help?: string
    required?: boolean
    children: React.ReactNode
}

// Label + required marker + helper text. Children must use id and aria-describedby={`${id}-help`}.
export const Field = ({ id, label, help, required, children }: FieldProps) => (
    <div className="space-y-1.5">
        <Label htmlFor={id} className="text-sm font-semibold">
            {label}
            {required && <span className="ml-1 text-destructive" aria-hidden="true">*</span>}
            {required && <span className="sr-only"> (obligatorio)</span>}
        </Label>
        {children}
        {help && <p id={`${id}-help`} className="text-xs text-muted-foreground">{help}</p>}
    </div>
)

export const AdvancedSection = ({ children }: { children: React.ReactNode }) => (
    <details className="group rounded-xl border bg-card shadow-sm">
        <summary className="cursor-pointer select-none rounded-xl px-6 py-4 text-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Avanzado
            <span className="block text-sm font-normal text-muted-foreground">Ajustes opcionales y detalles técnicos. La mayoría de las personas no los necesita.</span>
        </summary>
        <div className="space-y-4 px-6 pb-6">{children}</div>
    </details>
)
