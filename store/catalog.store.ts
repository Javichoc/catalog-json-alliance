import { create } from "zustand";

interface CatalogStore {
    idUsers: string[];
    title: string;
    description: string;
    content: {
        html: string;
    };
    type: number;
    createdBy: string;
    modifiedBy: string;
    note: string;
    setCatalog: (catalog: Partial<CatalogStore>) => void;
}

export const useCatalogStore = create<CatalogStore>((set) => ({
    idUsers: [],
    title: "",
    description: "",
    content: {
        html: "",
    },
    type: 1,
    createdBy: "",
    modifiedBy: "",
    note: "",
    setCatalog: (catalog) => set((state) => ({ ...state, ...catalog })),
}));
