import { cn } from "@/lib/utils"

export interface Status {
    kind: "success" | "error"
    message: string
}

export const StatusMessage = ({ status, className }: { status: Status | null; className?: string }) => {
    if (!status) return null
    const isError = status.kind === "error"
    return (
        <p
            role={isError ? "alert" : "status"}
            className={cn(
                "rounded-md border px-3 py-2 text-sm break-words",
                isError
                    ? "border-destructive/50 bg-destructive/10 text-destructive"
                    : "border-ring bg-ring/10 text-success",
                className
            )}
        >
            {status.message}
        </p>
    )
}
