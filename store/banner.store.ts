import { create } from "zustand";

export interface IBanner {
  active: boolean;
  translations: Translation[];
}

export interface Translation {
  lang: string
  title: string
  titleColor: string
  description: string
  descriptionColor: string
  background: Background
  buttonLink: ButtonLink
}

export interface Background {
  imageSrc: string
  baseColor: string
}

export interface ButtonLink {
  text: string
  link: string
  backgroundColor: string
  borderColor: string
  textColor: string
}
export type Languages = "en-US" | "es-US"|"ru-RU" | "zh-CN"


const initialTranslations: Translation[] = [
  {
    lang: "en-US",
    title: "",
    titleColor: "",
    description: "",
    descriptionColor: "",
    background: {
      imageSrc: "",
      baseColor: "",
    },
    buttonLink: {
      text: "",
      link: "",
      backgroundColor: "",
      borderColor: "",
      textColor: "",
    },
  },
  {
    "lang": "es-US",
    "title": "",
    "titleColor": "",
    "description": "",
    "descriptionColor": "",
    "background": {
      "imageSrc": "",
      "baseColor": "",
    },
    "buttonLink": {
      "text": "",
      "link": "",
      "backgroundColor": "",
      "borderColor": "",
      "textColor": "",
    }
  },
  {
    "lang": "ru-RU",
    "title": "",
    "titleColor": "",
    "description": "",
    "descriptionColor": "",
    "background": {
      "imageSrc": "",
      "baseColor": "",
    },
    "buttonLink": {
      "text": "",
      "link": "",
      "backgroundColor": "",
      "borderColor": "",
      "textColor": "",
    }
  },
  {
    "lang": "zh-CN",
    "title": "",
    "titleColor": "",
    "description": "",
    "descriptionColor": "",
    "background": {
        "imageSrc": "",
        "baseColor": "",
    },
    "buttonLink": {
        "text": "",
        "link": "",
        "backgroundColor": "",
        "borderColor": "",
        "textColor": "",
    }
}
]
interface Actions {
  setTranslation: (translation: Translation[]) => void;
}

export const useBannerStore = create<IBanner & Actions>((set) => ({
  active: true,
  translations: initialTranslations,
  setTranslation: (translation) => {
    set({ translations: translation })
  }
}));
