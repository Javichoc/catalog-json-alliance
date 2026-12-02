/* eslint-disable @next/next/no-img-element */
'use client'

import { useState } from "react"
import { ArrowLeft, BarChart3, Battery, Home, Inbox, ListFilter, MoreHorizontal, Plane, Search, Signal, Wifi } from "lucide-react"
import { Languages, useBannerStore } from "@/store/banner.store"
import { useCatalogStore } from "@/store/catalog.store"
import { PreviewBanner } from "./previewBanner"

type Platform = "android" | "ios"
type Screen = "home" | "inbox" | "stats" | "more"

const LANGS: Languages[] = ["en-US", "es-US", "ru-RU", "zh-CN"]

// Real app colors (mock content, not the tool's brand tokens).
const LIME = "#84BD00"

const TABS: { id: Screen; label: string; Icon: typeof Home }[] = [
    { id: "home", label: "Inicio", Icon: Home },
    { id: "inbox", label: "Buzón", Icon: Inbox },
    { id: "stats", label: "Stats", Icon: BarChart3 },
    { id: "more", label: "Más", Icon: MoreHorizontal },
]

type Status = "COMPLETADO" | "READY PICK UP" | "RELEASED PPQ" | "EN TRÁNSITO" | "EN ADUANA" | "PENDIENTE"

// Mock content only: fictitious clients and guide numbers.
const SHIPMENTS: { from: string; fromTime: string; fromDate: string; to: string; toTime: string; toDate: string; awb: string; shipper: string; status: Status }[] = [
    { from: "BOG", fromTime: "19:34", fromDate: "Mié, 25 Nov", to: "MIA", toTime: "22:43", toDate: "Mié, 25 Nov", awb: "176-6385 3182", shipper: "VALLE VERDE FLORES S.A.", status: "COMPLETADO" },
    { from: "UIO", fromTime: "11:38", fromDate: "Mié, 25 Nov", to: "MIA", toTime: "18:55", toDate: "Mié, 25 Nov", awb: "992-0431 2932", shipper: "ANDES BLOOM EXPORT", status: "READY PICK UP" },
    { from: "UIO", fromTime: "09:12", fromDate: "Jue, 26 Nov", to: "MIA", toTime: "14:20", toDate: "Jue, 26 Nov", awb: "145-7720 1186", shipper: "ROSAS DEL SOL CIA.", status: "RELEASED PPQ" },
    { from: "MDE", fromTime: "03:00", fromDate: "Jue, 26 Nov", to: "MIA", toTime: "06:00", toDate: "Jue, 26 Nov", awb: "AWB_M_Pend_Jueves", shipper: "CAMPO ALEGRE FRESH INC", status: "PENDIENTE" },
    { from: "BOG", fromTime: "06:00", fromDate: "Vie, 27 Nov", to: "MIA", toTime: "10:30", toDate: "Vie, 27 Nov", awb: "AWB_PendB_Domingo", shipper: "CAMPO ALEGRE FRESH INC", status: "PENDIENTE" },
    { from: "UIO", fromTime: "17:30", fromDate: "Vie, 27 Nov", to: "MIA", toTime: "22:30", toDate: "Vie, 27 Nov", awb: "369-1178 3936", shipper: "HACIENDA LUNA LLC", status: "EN TRÁNSITO" },
    { from: "GYE", fromTime: "13:05", fromDate: "Sáb, 28 Nov", to: "MIA", toTime: "17:40", toDate: "Sáb, 28 Nov", awb: "406-0216 4050", shipper: "MAR AZUL SEAFOOD", status: "EN ADUANA" },
    { from: "LIM", fromTime: "21:15", fromDate: "Sáb, 28 Nov", to: "MIA", toTime: "02:10", toDate: "Dom, 29 Nov", awb: "203-5519 7741", shipper: "PERU ANDINO TRADING", status: "EN TRÁNSITO" },
    { from: "MDE", fromTime: "08:45", fromDate: "Dom, 29 Nov", to: "MIA", toTime: "11:50", toDate: "Dom, 29 Nov", awb: "811-3094 5528", shipper: "ORQUÍDEAS DEL NORTE", status: "COMPLETADO" },
    { from: "BOG", fromTime: "15:20", fromDate: "Lun, 30 Nov", to: "MIA", toTime: "19:35", toDate: "Lun, 30 Nov", awb: "AWB_B_Pend_Lunes", shipper: "VALLE VERDE FLORES S.A.", status: "PENDIENTE" },
]

// Pending shipments have not departed: plane at the origin, open circle at the destination.
const STATUS_STYLE: Record<Status, string> = {
    "COMPLETADO": "bg-[#84BD00]",
    "READY PICK UP": "bg-[#84BD00]",
    "RELEASED PPQ": "bg-[#84BD00]",
    "EN TRÁNSITO": "bg-sky-600",
    "EN ADUANA": "bg-orange-500",
    "PENDIENTE": "bg-[#E5BE3A]",
}

const RouteLine = ({ pending }: { pending: boolean }) => (
    <div className="flex items-center w-full text-neutral-700" aria-hidden="true">
        {pending ? <Plane size={16} className="shrink-0" fill="currentColor" /> : <span className="size-2 rounded-full bg-neutral-700 shrink-0" />}
        <span className="h-px flex-1 bg-neutral-700" />
        {pending ? <span className="size-2 rounded-full border border-neutral-700 shrink-0" /> : <Plane size={16} className="shrink-0" fill="currentColor" />}
    </div>
)

// Spanish-style short date, e.g. "lun, 30 nov"
const formatToday = () =>
    new Intl.DateTimeFormat("es", { weekday: "short", day: "numeric", month: "short" })
        .format(new Date())
        .replace(/\./g, "")
        .replace(" ", ", ")

const StatusBar = ({ platform }: { platform: Platform }) => (
    <div className={`flex items-center justify-between px-6 h-8 text-[11px] font-semibold shrink-0 ${platform === "ios" ? "pt-2" : ""}`}>
        <span>9:07</span>
        <span className="flex items-center gap-1">
            <Wifi size={12} />
            <Signal size={12} />
            <Battery size={14} />
        </span>
    </div>
)


const HomeScreen = ({ lang }: { lang: Languages }) => {
    const translations = useBannerStore(state => state.translations)
    const [target, setTarget] = useState<string | null>(null)

    return (
        <div className="pb-3">
            <img src="/brand/logo-color.png" alt="Logiztik Group" className="h-6 w-auto ml-4 mt-3 mb-2" />
            <div className="relative">
                <PreviewBanner
                    hideLabel
                    fullBleed
                    lang={lang}
                    banner={translations.find(t => t.lang === lang)}
                    onLinkClick={(link) => setTarget(link || "(enlace vacío)")}
                />
            </div>
            {/* The search row floats over the bottom of the banner, as in the real app. */}
            <div className="relative z-10 flex items-center gap-2 px-3 -mt-5">
                <div className="flex flex-1 items-center gap-2 bg-white rounded-xl shadow-md px-3 h-11 text-xs text-neutral-500">
                    <Search size={16} className="text-neutral-700" /> Buscar por número de guía
                </div>
                <span className="grid size-11 place-items-center rounded-xl bg-white shadow-md" style={{ color: LIME }}>
                    <ListFilter size={20} />
                </span>
            </div>
            <div className="flex justify-between px-3 mt-1 text-[10px] text-neutral-500">
                <span>Mostrando {SHIPMENTS.length} resultados</span>
                <span>Sin filtros</span>
            </div>
            {target && <p className="mx-3 mt-2 text-[10px] rounded bg-neutral-800 text-white px-2 py-1 break-all">Abre: {target}</p>}
            <div className="space-y-3 px-3 mt-2">
                {SHIPMENTS.map(s => (
                    <div key={s.awb} className="bg-white rounded-md shadow-md px-3 py-3 text-neutral-600">
                        <div className="flex items-start gap-2">
                            <div className="text-left shrink-0"><p className="text-[28px] leading-none text-neutral-600">{s.from}</p><p className="text-sm text-neutral-400">{s.fromTime}</p><p className="text-[11px] text-neutral-400">{s.fromDate}</p></div>
                            <div className="flex-1 min-w-0 space-y-2.5">
                                <div className={`mx-auto w-fit rounded px-4 py-0.5 text-[10px] font-bold text-white ${STATUS_STYLE[s.status]}`}>{s.status}</div>
                                <RouteLine pending={s.status === "PENDIENTE"} />
                                <div className="text-center text-[11px] leading-tight text-neutral-400 break-words"><p>{s.awb}</p><p className="text-[10px]">{s.shipper}</p></div>
                            </div>
                            <div className="text-right shrink-0"><p className="text-[28px] leading-none text-neutral-600">{s.to}</p><p className="text-sm text-neutral-400">{s.toTime}</p><p className="text-[11px] text-neutral-400">{s.toDate}</p></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const InboxScreen = () => {
    const title = useCatalogStore(state => state.title)
    const html = useCatalogStore(state => state.content.html)

    return (
        <div className="relative flex flex-col flex-1 min-h-0 px-3 pb-3">
            <div className="relative flex items-center justify-center h-12 shrink-0">
                <ArrowLeft size={22} className="absolute left-1" style={{ color: LIME }} />
                <p className="text-sm font-light text-neutral-600">BUZÓN</p>
            </div>
            {!title && !html ? (
                <p className="text-center text-xs text-neutral-500 mt-10">Aún no hay notificación. Completa un título y el HTML.</p>
            ) : (
                <div className="flex flex-col flex-1 min-h-0 bg-white rounded-3xl shadow-md overflow-hidden">
                    <p className="bg-neutral-100 text-center font-bold text-sm py-4 text-neutral-600 uppercase">{title}</p>
                    <p className="px-4 py-2 text-base font-light text-neutral-400">{formatToday()}</p>
                    <iframe
                        title="Contenido de la notificación"
                        sandbox=""
                        srcDoc={html}
                        className="flex-1 w-full min-h-0 border-0"
                    />
                </div>
            )}
        </div>
    )
}

const Placeholder = ({ name }: { name: string }) => (
    <p className="text-center text-xs text-neutral-500 mt-20">{name} (sin simular)</p>
)

interface EmulatorProps {
    initialScreen?: Screen
    // Optional controlled banner language: lets the page keep its tabs and the phone in sync.
    lang?: Languages
    onLangChange?: (l: Languages) => void
}

export const DeviceEmulator = ({ initialScreen = "home", lang: langProp, onLangChange }: EmulatorProps) => {
    const [innerLang, setInnerLang] = useState<Languages>("en-US")
    const lang = langProp ?? innerLang
    const setLang = (l: Languages) => { setInnerLang(l); onLangChange?.(l) }
    const [platform, setPlatform] = useState<Platform>("android")
    const [screen, setScreen] = useState<Screen>(initialScreen)
    const ios = platform === "ios"

    return (
        <div className="flex flex-col items-center gap-3 pt-4">
            <div className="flex items-center gap-1 rounded-lg bg-muted p-1 text-sm font-semibold">
                {(["android", "ios"] as Platform[]).map(p => (
                    <button
                        key={p}
                        type="button"
                        onClick={() => setPlatform(p)}
                        className={`px-3 py-1 rounded-md ${platform === p ? "bg-background shadow" : "text-muted-foreground"}`}
                    >
                        {p === "ios" ? "iOS" : "Android"}
                    </button>
                ))}
                {screen === "home" && (
                    <select
                        aria-label="Idioma del banner"
                        value={lang}
                        onChange={(e) => setLang(e.target.value as Languages)}
                        className="ml-1 px-2 py-1 rounded-md bg-background text-sm font-normal"
                    >
                        {LANGS.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                )}
            </div>
            <div
                className={`relative flex flex-col bg-black p-[10px] shadow-xl aspect-[9/19.5] h-[80vh] max-h-[80vh] ${ios ? "rounded-[44px]" : "rounded-[32px]"}`}
            >
                <div className={`relative flex flex-col flex-1 min-h-0 overflow-hidden bg-[#F4F5FA] text-black ${ios ? "rounded-[36px]" : "rounded-[24px]"}`}>
                    {ios
                        ? <div className="absolute top-2 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-black z-10" />
                        : <div className="absolute top-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-black z-10" />}
                    <StatusBar platform={platform} />
                    <div className="flex-1 min-h-0 overflow-y-auto flex flex-col [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {screen === "home" && <HomeScreen lang={lang} />}
                        {screen === "inbox" && <InboxScreen />}
                        {screen === "stats" && <Placeholder name="Stats" />}
                        {screen === "more" && <Placeholder name="Más" />}
                    </div>
                    <nav className="flex bg-white shrink-0">
                        {TABS.map(({ id, label, Icon }) => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => setScreen(id)}
                                className="flex-1 flex flex-col items-center gap-0.5 pb-1.5 text-[10px]"
                                style={{ color: screen === id ? LIME : "#404040" }}
                            >
                                <span className="h-[3px] w-8 rounded-full mb-1.5" style={{ background: screen === id ? LIME : "transparent" }} />
                                <Icon size={22} />
                                {label}
                            </button>
                        ))}
                    </nav>
                    <div className="mx-auto my-1.5 h-1 w-28 rounded-full bg-neutral-800 shrink-0" />
                </div>
            </div>
        </div>
    )
}
