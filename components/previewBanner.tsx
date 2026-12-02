/* eslint-disable @next/next/no-img-element */
'use client'

import { Languages, Translation } from "@/store/banner.store"
import { Label } from "./ui/label"

interface Props {
    banner?: Translation
    lang?: Languages
    hideLabel?: boolean
    // Edge-to-edge, taller, square corners (real app home).
    fullBleed?: boolean
    onLinkClick?: (link?: string) => void
}
export const PreviewBanner = ({ banner, lang, hideLabel, fullBleed, onLinkClick }: Props) => {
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
    const h = fullBleed ? 165 : 150
    const round = fullBleed ? '' : 'rounded-lg'
        
    return (
        <div
            className="w-full space-y-2"
        >
            {!hideLabel && (
                <Label
                    className="text-lg font-bold"
                >Vista previa {lang}</Label>
            )}
            <div
                className={`w-full ${round} ${hideLabel ? '' : 'mt-8'} relative`}
                style={{
                    height: h,
                    background: isBackgroundColor ? background?.baseColor : `transparent`,
                }}
            >
                {
                    isImage && (<img
                        src={background?.imageSrc}
                        className={`${round} object-cover w-full`}
                        style={{ height: h }}
                        alt="Banner promocional"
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
                                    onClick={onLinkClick && ((e) => { e.preventDefault(); onLinkClick(buttonLink?.link) })}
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