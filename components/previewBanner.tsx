/* eslint-disable @next/next/no-img-element */
'use client'

import { Languages, Translation } from "@/store/banner.store"
import { Label } from "./ui/label"

interface Propps {
    banner?: Translation
    lang?: Languages
}
export const PreviewBanner = ({ banner, lang }: Propps) => {
    const {
        buttonLink,
        title,
        titleColor,
        description,
        descriptionColor,
        background,
    } = banner ?? {}

    const isButton = Boolean(buttonLink?.text)
    const isBackgroundLink = Boolean(buttonLink?.backgroundColor)
    const isBorderLink = Boolean(buttonLink?.borderColor)
    const isTitle = Boolean(title)
    const isTitleColor = Boolean(titleColor)
    const isDescription = Boolean(description)
    const isDescriptionColor = Boolean(descriptionColor)
    const isImage = Boolean(background?.imageSrc)
    const isBackgroundColor = Boolean(background?.baseColor)
    const isTextColor = Boolean(buttonLink?.textColor)
        
    return (
        <div
            className="w-full space-y-2"
        >
            <Label
                className="text-lg font-bold"
            >Preview {lang}</Label>
            <div
                className={`w-ful rounded-lg mt-8
                    h-[150px]
                    relative
                `}
                style={{
                    background: isBackgroundColor ? background?.baseColor : `transparent`,
                }}
            >
                {
                    isImage && (<img
                        src="https://stolamedia.blob.core.windows.net/lamedia/BANNER%20360/HOLIDAYS%202024.png"
                        className="rounded-lg
                        h-[150px]
                        object-cover
                    "
                        alt="Holiday Banner"
                        height={150}
                    />)
                }

                <div
                    className=" absolute top-0 left-0 w-full h-full flex justify-between items-center  flex-row px-4"
                >
                    <div
                        className="flex flex-col flex-1 "
                    >
                        {
                            isTitle && (
                                <h1
                                    className="text-2xl font-bold "
                                    style={{
                                        color: isTitleColor ? titleColor : 'white',
                                    }}
                                >
                                    {title}
                                </h1>
                            )
                        }
                        {
                            isDescription && (
                                <p
                                    style={{
                                        color: isDescriptionColor ? descriptionColor : 'white',
                                    }}
                                >
                                    {description}
                                </p>
                            )
                        }

                    </div>
                    {
                        isButton && (

                            <div

                            >
                                <a
                                    href={buttonLink?.link}
                                    target="_blank"
                                    className={`px-4 py-2
                            rounded-lg
                            text-sm
                            border-2
                            `}

                                    style={{
                                        backgroundColor: isBackgroundLink ? buttonLink?.backgroundColor : 'transparent',
                                        borderColor: isBorderLink ? buttonLink?.borderColor : 'white',
                                        color: isTextColor ? buttonLink?.textColor : 'white',
                                    }}
                                >
                                    {buttonLink?.text}
                                </a>
                            </div>
                        )
                    }

                </div>
            </div>
        </div>
    )
}