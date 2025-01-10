import { JsonForm } from "@/components/form/jsonForm";
import { HtmlPreview } from "@/components/htmlPreview";
import { JsonPreview } from "@/components/jsonPreview";
import { RenderLinks } from "@/components/renderLinks";
import { SendNotification } from "@/components/sendNotification";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  
  return (
    <div className=" justify-center pt-3 pl-3">
      <RenderLinks />
      <div className=" grid grid-cols-4 max-w-7xl mx-auto" >
        <div className="w-full p-4 col-span-2">
          <Tabs defaultValue="info" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="info" className="font-semibold">Info</TabsTrigger>
              <TabsTrigger value="send" className="font-semibold">Send</TabsTrigger>
            </TabsList>
            <TabsContent value="info">
              <JsonForm />
            </TabsContent>
            <TabsContent value="send">
              <SendNotification />
            </TabsContent>
          </Tabs>
        </div>
        <div
          className="col-span-2"
        >
          <div className="w-full pt-4">
            <Tabs defaultValue="json" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="json" className="font-semibold">Preview Json</TabsTrigger>
                <TabsTrigger value="html" className="font-semibold">Preview Html</TabsTrigger>
              </TabsList>
              <TabsContent value="html">
                <HtmlPreview />
              </TabsContent>
              <TabsContent value="json">
                <JsonPreview />
              </TabsContent>
            </Tabs>

          </div>
        </div>
      </div>

    </div>
  );
}
