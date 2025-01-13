'use client'
import { useBannerStore } from "@/store/banner.store"
import { PreviewBanner } from "./previewBanner"

export const RenderBanners = () => {
    const translatios = useBannerStore(state => state.translatios);
    const bannerEn = translatios.find(t => t.lang === 'en-US') 
    const bannerEs = translatios.find(t => t.lang === 'es-ES')
    
    return (
        <div
            className="w-full space-y-4"
        >
            <PreviewBanner banner={bannerEn} lang="en-US"/>
            <PreviewBanner banner={bannerEs} lang="en-US"/>
            <PreviewBanner banner={translatios.find(t => t.lang === 'ru-RU')} lang="ru-RU"/>
            <PreviewBanner banner={translatios.find(t => t.lang === 'zh-CN')} lang="zh-CN"/>
        </div>
    )
}