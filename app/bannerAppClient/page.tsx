"use client";

import { useState } from "react";
import { Languages as LanguagesIcon } from "lucide-react";
import { DeviceEmulator } from "@/components/deviceEmulator";
import { AdvancedSection } from "@/components/formSection";
import { TranslationForm } from "@/components/form/translationForm";
import { PageShell } from "@/components/pageShell";
import { PreviewJsonBanner } from "@/components/previewJsonBanner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LANGS = [
  { value: "en-us", lang: "en-US", label: "Inglés" },
  { value: "es-us", lang: "es-US", label: "Español" },
  { value: "ru-ru", lang: "ru-RU", label: "Ruso" },
  { value: "zh-cn", lang: "zh-CN", label: "Chino" },
] as const;

export default function Page() {
  const [lang, setLang] = useState<(typeof LANGS)[number]["lang"]>("en-US");

  return (
    <PageShell
      title="Creador de banners"
      form={
        <div className="space-y-4">
          <Tabs
            value={lang.toLowerCase()}
            onValueChange={(v) => setLang(LANGS.find((l) => l.value === v)!.lang)}
            className="w-full"
          >
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold"><LanguagesIcon className="size-4" aria-hidden="true" />Idioma del banner</p>
            <TabsList className="grid w-full grid-cols-4" aria-label="Idioma del banner">
              {LANGS.map(({ value, label }) => (
                <TabsTrigger key={value} value={value} className="font-semibold">{label}</TabsTrigger>
              ))}
            </TabsList>
            {LANGS.map(({ value, lang }) => (
              <TabsContent key={value} value={value}>
                <TranslationForm lang={lang} />
              </TabsContent>
            ))}
          </Tabs>
          <AdvancedSection>
            <PreviewJsonBanner />
          </AdvancedSection>
        </div>
      }
      preview={<DeviceEmulator initialScreen="home" lang={lang} onLangChange={setLang} />}
    />
  )
}
