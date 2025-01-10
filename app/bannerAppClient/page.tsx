
import { TranslationForm } from "@/components/form/translationForm";
import { PreviewJsonBanner } from "@/components/previewJsonBanner";
import { RenderBanners } from "@/components/renderBanners";
import { RenderLinks } from "@/components/renderLinks";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Page() {


  return (
    <div className=" justify-center pt-3 pl-3">
      <RenderLinks />

      <div className=" grid grid-cols-4 max-w-7xl mx-auto" >
        <div className="w-full p-4 col-span-2">
          <Tabs defaultValue="en-us" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="en-us" className="font-semibold">EN-US</TabsTrigger>
              <TabsTrigger value="es-us" className="font-semibold">ES-US</TabsTrigger>
              <TabsTrigger value="ru-ru" className="font-semibold">RU-RU</TabsTrigger>
              <TabsTrigger value="zh-cn" className="font-semibold">ZH-CN</TabsTrigger>
            </TabsList>
            <TabsContent value="en-us">
              <TranslationForm lang="en-US" />
            </TabsContent>
            <TabsContent value="es-us">
              <TranslationForm lang="es-ES" />
            </TabsContent>
            <TabsContent value="ru-ru">
              <TranslationForm lang="ru-RU" />
            </TabsContent>
            <TabsContent value="zh-cn">
              <TranslationForm lang="zh-CN" />
            </TabsContent>

          </Tabs>
        </div>
        <div
          className="col-span-2"
        >
          <div className="w-full pt-4">
            <Tabs defaultValue="preview" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="preview" className="font-semibold">Preview</TabsTrigger>
                <TabsTrigger value="json" className="font-semibold">JSON</TabsTrigger>

              </TabsList>
              <TabsContent value="preview">
                <RenderBanners />
              </TabsContent>
              <TabsContent value="json">
                <PreviewJsonBanner />
              </TabsContent>


            </Tabs>


          </div>
        </div>
      </div>

    </div>
  )
}