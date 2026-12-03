import { PHOTOS } from "@/lib/photos";

export type GalleryCategory = "All" | "Ambience" | "Team" | "Beverages";
export type GalleryItem = {
  id: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
  alt: string;
  caption: string;
  placeholder: boolean;
};

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = ["All", "Ambience", "Team", "Beverages"];

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  { id: "exterior", category: "Ambience", src: PHOTOS.hero, alt: "The illuminated Rouché Café sign above its open-air seating", caption: "The café after sunset", placeholder: false },
  { id: "team", category: "Team", src: PHOTOS.team, alt: "The café team at the service counter under the green awning", caption: "Behind the counter", placeholder: false },
  { id: "shake", category: "Beverages", src: PHOTOS.shake, alt: "A shake being poured into a chocolate-lined glass", caption: "The chocolate pour", placeholder: false },
  { id: "latte", category: "Beverages", src: PHOTOS.coffee, alt: "Heart-shaped latte art in a white coffee cup", caption: "Latte art", placeholder: false },
  { id: "patio", category: "Ambience", src: PHOTOS.patio, alt: "Illustrated view of the wicker hanging chair on the patio", caption: "Patio detail · AI illustration", placeholder: true },
];

export function filterGallery(category: GalleryCategory): GalleryItem[] {
  return GALLERY_ITEMS.filter((item) => category === "All" || item.category === category);
}
