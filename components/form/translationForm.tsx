'use client'
import { Languages, useBannerStore } from "@/store/banner.store"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Input } from "../ui/input"
import { Label } from "../ui/label"

interface Propps {
    lang: Languages
}
export const TranslationForm = ({ lang }: Propps) => {
    const state = useBannerStore(state => state);
    const setTranslation = useBannerStore(state => state.setTranslation);
    const translation = state.translatios.find(t => t.lang === lang)
    const { title, titleColor, description, descriptionColor } = translation ?? {}
    const { imageSrc, baseColor } = translation?.background ?? {}
    const { text, link, backgroundColor, borderColor, textColor } = translation?.buttonLink ?? {}

    const changeValue = (name: string, value: string) => {
        if (!translation) return

        const newTranslation = {
            ...translation,
            [name]: value
        }
        const index = state.translatios.findIndex(t => t.lang === lang)
        const bTrans = state.translatios
        bTrans[index] = newTranslation

        setTranslation([...bTrans])
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        changeValue(name, value)
    }
    const handleChangeBackground = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (!translation) return
        const newTranslation = {
            ...translation,
            background: {
                ...translation.background,
                [name]: value
            }
        }
        const index = state.translatios.findIndex(t => t.lang === lang)
        const bTrans = state.translatios
        bTrans[index] = newTranslation

        setTranslation([...bTrans])
    }
    const handleChangeButtonLink = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (!translation) return
        const newTranslation = {
            ...translation,
            buttonLink: {
                ...translation.buttonLink,
                [name]: value
            }
        }
        const index = state.translatios.findIndex(t => t.lang === lang)
        const bTrans = state.translatios
        bTrans[index] = newTranslation

        setTranslation([...bTrans])
    }

    return (
        <div className="w-full space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle>
                        Background
                    </CardTitle>
                </CardHeader>
                <CardContent
                    className="pt-4"
                >
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Image Src:</Label>
                        <Input
                            id="imageSrc"
                            name="imageSrc"
                            placeholder=""
                            onChange={handleChangeBackground}
                            value={imageSrc}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Base Color:</Label>
                        <Input
                            id="baseColor"
                            name="baseColor"
                            placeholder=""
                            onChange={handleChangeBackground}
                            value={baseColor}
                        />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardContent className="pt-4">
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Title:</Label>
                        <Input
                            id="tittle"
                            name="title"
                            placeholder=""
                            onChange={handleChange}
                            value={title}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Title Color:</Label>
                        <Input
                            id="titleColor"
                            name="titleColor"
                            placeholder=""
                            onChange={handleChange}
                            value={titleColor}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="description"
                            className="text-sm font-semibold"
                        >Description:</Label>
                        <Input
                            id="description"
                            onChange={handleChange}
                            name="description"
                            value={description}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="descriptionColor"
                            className="text-sm font-semibold"
                        >Description Color:</Label>
                        <Input
                            id="descriptionColor"
                            onChange={handleChange}
                            name="descriptionColor"
                            value={descriptionColor}
                        />
                    </div>
                </CardContent>
            </Card>


            <Card>
                <CardHeader>
                    <CardTitle>
                        Button Link
                    </CardTitle>
                </CardHeader>
                <CardContent
                    className="pt-4"
                >
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Text:</Label>
                        <Input
                            id="text"
                            name="text"
                            placeholder=""
                            onChange={handleChangeButtonLink}
                            value={text}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Link:</Label>
                        <Input
                            id="link"
                            name="link"
                            placeholder=""
                            onChange={handleChangeButtonLink}
                            value={link}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Background Color:</Label>
                        <Input
                            id="backgroundColor"
                            name="backgroundColor"
                            placeholder=""
                            onChange={handleChangeButtonLink}
                            value={backgroundColor}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Border Color:</Label>
                        <Input
                            id="borderColor"
                            name="borderColor"
                            placeholder=""
                            onChange={handleChangeButtonLink}
                            value={borderColor}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="tittle"
                            className="text-sm font-semibold"
                        >Text Color:</Label>
                        <Input
                            id="textColor"
                            name="textColor"
                            placeholder=""
                            onChange={handleChangeButtonLink}
                            value={textColor}
                        />
                    </div>
                </CardContent>
            </Card>

        </div>
    )
}