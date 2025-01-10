import Link from "next/link"
import { Button } from "./ui/button"

export const RenderLinks = () => {
    return (
        <div
            className="felx justify-center pt-3 pl-3 space-x-2"
        >
            <Button>
                <Link href="/">
                    Notification
                </Link>
            </Button>
            <Button>
                <Link href="/bannerAppClient">
                    Banner App Client
                </Link>
            </Button>
        </div>
    )
}