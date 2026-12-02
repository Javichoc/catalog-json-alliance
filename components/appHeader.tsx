import Image from "next/image"
import { RenderLinks } from "./renderLinks"

// Official Logiztik Group header: dark green bar (#034430), white logo, 4px light-green accent bar.
export const AppHeader = () => (
    <header>
        <div className="bg-[#034430] text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3">
                <div className="flex items-center gap-4">
                    <Image
                        src="/brand/logo-blanco.png"
                        alt="Logiztik Group"
                        width={1586}
                        height={311}
                        priority
                        className="h-9 w-auto"
                    />
                    <span className="border-l border-white/30 pl-4 text-base font-semibold">Centro de Comunicaciones</span>
                </div>
                <RenderLinks />
            </div>
        </div>
        <div className="h-1 bg-[#6DA400]" aria-hidden="true" />
    </header>
)
