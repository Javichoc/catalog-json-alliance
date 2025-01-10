'use client'
import { useBannerStore } from "@/store/banner.store";
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button";

export const PreviewJsonBanner = () => {
    const state = useBannerStore(state => state);
    const json = {
        active: state.active,
        translations: state.translatios
    }

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(JSON.stringify(json, null, 2));
            alert("Copied to clipboard");
        } catch (err) {
            console.error("Failed to copy to clipboard:", err);
        }
    }


    return (
        <div className="w-full  space-y-2 ">
            <div>
                <Button
                    className="p-2 rounded-md w-full"
                    onClick={copyToClipboard}
                >
                    Copy to clipboard
                </Button>
            </div>
            <Card
                className="bg-gray-950"
            >
                <CardContent className="pt-4">
                    <pre className="text-white">
                        {JSON.stringify(json, null, 2)}
                    </pre>
                </CardContent>
            </Card>
        </div>
    )
}