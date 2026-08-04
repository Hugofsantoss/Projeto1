import manifest from "./images.json";

export interface HotelImage {
  src: string;
  alt: string;
  cover: boolean;
}

export type ImageCategory =
  | "home"
  | "brand"
  | "acomodacoes"
  | "restaurante"
  | "eventos"
  | "experiencias"
  | "turismo";

const typedManifest = manifest as Record<ImageCategory, HotelImage[]>;

/** Todas as imagens reais do hotel, organizadas por categoria. */
export const images = typedManifest;

/** Retorna a imagem de capa de uma categoria (ou a primeira disponível). */
export function coverOf(category: ImageCategory): HotelImage {
  const list = images[category];
  return list.find((img) => img.cover) ?? list[0];
}

/** Retorna N imagens de uma categoria, ignorando a capa se `skipCover`. */
export function pick(category: ImageCategory, count?: number, skipCover = false): HotelImage[] {
  const list = skipCover ? images[category].filter((img) => !img.cover) : images[category];
  return typeof count === "number" ? list.slice(0, count) : list;
}

/**
 * Nome do arquivo (sem o caminho da pasta). Buscar apenas no basename evita
 * que um fragmento como "restaurante" combine acidentalmente com o próprio
 * caminho da categoria (`/images/restaurante/...`) e traga qualquer imagem
 * da pasta errada — bug real encontrado na revisão visual desta skill.
 */
function basename(src: string): string {
  return src.slice(src.lastIndexOf("/") + 1);
}

/** Busca uma imagem específica pelo trecho do nome do arquivo. */
export function find(category: ImageCategory, fragment: string): HotelImage | undefined {
  return images[category].find((img) => basename(img.src).includes(fragment));
}

/** Busca todas as imagens de uma categoria cujo nome de arquivo contém o trecho informado. */
export function filterBy(category: ImageCategory, fragment: string): HotelImage[] {
  return images[category].filter((img) => basename(img.src).includes(fragment));
}

export const logo = images.brand[0];
