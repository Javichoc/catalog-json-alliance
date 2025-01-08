"use client"

import { useCatalogStore } from "@/store/catalog.store";
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Textarea } from "../ui/textarea";
import { useQueueStore } from "@/store/queue.store";
import { useEffect } from "react";
import { Card, CardContent } from "../ui/card";


export function JsonForm() {
  const store = useCatalogStore(state => state);
  const setJsonMessage = useQueueStore(state => state.setJsonMessage);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    store.setCatalog({ [name]: value });
  }

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { value } = e.target;
    store.setCatalog({ content: { html: value } });

  }
  const handleIdUsersChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    store.setCatalog({ [name]: value.split(",") });

  }

  useEffect(() => {
    setJsonMessage(JSON.stringify(store, null, 2));
  }, [store, setJsonMessage])

  return (
    <Card>
      <CardContent className="space-y-2 pt-5">
        <div className="space-y-1">
          <Label htmlFor="name" className="text-sm font-semibold">Id Users:</Label>
          <Input id="idUsers"
            placeholder="Ingrese los id de los usuarios separados por coma"
            name="idUsers"
            onChange={handleIdUsersChange}
            value={store.idUsers.join(",")}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="tittle"
            className="text-sm font-semibold"
          >Title:</Label>
          <Input id="tittle"
            placeholder="Title"
            name="title"
            onChange={handleChange}
            value={store.title}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="description"
            className="text-sm font-semibold"
          >Description:</Label>
          <Input id="description"
            placeholder="Description"
            name="description"
            onChange={handleChange}
            value={store.description}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="content"
            className="text-sm font-semibold"
          >Content:</Label>
          <Textarea id="content" placeholder="Content"
            className="min-h-60"
            name="content"
            onChange={handleContentChange}
            value={store.content.html}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="createdBy"
            className="text-sm font-semibold"
          >Created By:</Label>
          <Input id="createdBy"
            placeholder="Created By"
            name="createdBy"
            onChange={handleChange}
            value={store.createdBy}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="modifiedBy"
            className="text-sm font-semibold"
          >Modified By:</Label>
          <Input id="modifiedBy"
            placeholder="Modified By"
            name="modifiedBy"
            onChange={handleChange}
            value={store.modifiedBy}
          />
        </div>
      </CardContent>
    </Card>
  )
}
