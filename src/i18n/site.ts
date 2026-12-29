export const locales = { es: "Español", en: "English", fr: "Français" };
export type Locale = keyof typeof locales;
export const languages = Object.keys(locales) as Locale[];
export const routes = {
  home: { es: "", en: "", fr: "" },
  materials: { es: "materiales", en: "materials", fr: "materiaux" },
  projects: { es: "proyectos", en: "projects", fr: "projets" },
  contact: { es: "contacto", en: "contact", fr: "contact" },
};
export type Page = keyof typeof routes;
export const pages = Object.keys(routes) as Page[];
export const pathFor = (lang: Locale, page: Page, slug?: string) =>
  "/" + [lang, routes[page][lang], slug].filter(Boolean).join("/") + "/";
export const company = {
  name: "Artemai de la Piedra S.L.",
  social: {
    Instagram: "",
    Facebook: "",
  },
  phones: ["950 128 894", "619 875 849"],
  address: "Pol. Ind. Rubira Sola, S/N, 04867 Macael, Almería",
};
export const tel = (phone: string) => "tel:+34" + phone.replaceAll(" ", "");
