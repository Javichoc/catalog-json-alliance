'use client'
import { Bell, LayoutTemplate } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
    { href: "/", label: "Notificación", Icon: Bell },
    { href: "/bannerAppClient", label: "Banner de la app cliente", Icon: LayoutTemplate },
]

export const RenderLinks = () => {
    const pathname = usePathname()
    return (
        <nav className="flex items-center gap-1" aria-label="Principal">
            {links.map(({ href, label, Icon }) => {
                const active = pathname === href
                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                            "inline-flex items-center gap-2 border-b-[3px] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                            active ? "border-[#6DA400] font-semibold" : "border-transparent text-white/85"
                        )}
                    >
                        <Icon className="size-4" aria-hidden="true" />
                        {label}
                    </Link>
                )
            })}
        </nav>
    )
}
