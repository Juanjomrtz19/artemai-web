// Commercial names retained as published. See docs/archivo.md.
export const palette = [
  "Amarillo Macael",
  "Amarillo Triana",
  "Arenisca",
  "Blanco Macael",
  "Caliza Capri",
  "Caliza Moca",
  "Crema Marfil",
  "Crema Moca",
  "Marrón Emperador",
  "Negro Calatorao",
  "Negro Marquina",
  "Rojo Alicante",
  "Rosa Portugués",
  "Sierra Elvira",
  "Travertino Jara",
  "Travertino Oro",
  "Travertino Rojo",
  "Travertino Romano",
];
import { existsSync } from "node:fs";
export const samples = palette.map((name) => {
  const id = name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replaceAll(" ", "-");
  const base = "/materiales/" + id;
  const path =
    base + (existsSync("public" + base + ".webp") ? ".webp" : ".jpg");
  return { name, id, src: existsSync("public" + path) ? path : null };
});
export const archive = {
  es: {
    heritage: "El oficio de la piedra",
    heading: "De la talla a la restauración",
    story:
      "En Macael, nuestro oficio une la talla tradicional con nuevas formas de trabajar la piedra. En el taller hemos dado forma a chimeneas, fuentes y columnas, y hemos trabajado en la restauración de patrimonio artístico público y privado.",
    process:
      "Desde la primera medición hasta la colocación, cada pieza se piensa para el lugar que va a ocupar.",
    others: "Otros materiales",
    selected: "Material de consulta",
    ask: "Consultar un material",
  },
  en: {
    heritage: "Stone craftsmanship",
    heading: "From carving to restoration",
    story:
      "Our workshop in Macael brings traditional carving together with new ways of working stone. We have made fireplaces, fountains and columns, and restored works of art in both public and private ownership.",
    process:
      "From the first measurements to installation, each piece is designed for the space it will occupy.",
    others: "More materials",
    selected: "Selected material",
    ask: "Enquire about a stone",
  },
  fr: {
    heritage: "Le métier de la pierre",
    heading: "De la taille à la restauration",
    story:
      "À Macael, notre atelier associe la taille traditionnelle à de nouvelles techniques. Nous avons façonné des cheminées, des fontaines et des colonnes et participé à la restauration du patrimoine artistique public et privé.",
    process:
      "De la prise de mesures à la pose, chaque pièce est conçue pour le lieu qui l’accueillera.",
    others: "Autres matériaux",
    selected: "Matériau sélectionné",
    ask: "Se renseigner sur une pierre",
  },
};
