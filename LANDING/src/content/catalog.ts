/**
 * Product platform data. The landing, the catalog and the product pages all
 * read from here. Display text lives in the dictionaries (catalog.products),
 * keyed by slug. Add a product = add an entry here + its strings.
 */
export type Category = "coveralls" | "shirts" | "trousers" | "outerwear" | "daily";
export type ProductStatus = "development" | "concept";
export type ViewId = "front" | "perspective" | "rear";
export type ColorId = "orange" | "carbon" | "navy" | "graphite";
export type HotspotId = "collar" | "chest" | "mesh" | "bands" | "sleeve" | "waist" | "rearPockets" | "yoke";

export type ProductView = {
  id: ViewId;
  asset: string;
  /** hem line as a fraction of image height: anchor of the floor reflection */
  hem: number;
  /** hotspots in image percentages; visual elements only */
  hotspots: { id: HotspotId; x: number; y: number }[];
};

export type Product = {
  slug: "evork-01" | "flex-shirt" | "flex-trousers" | "shield-outerwear" | "daily";
  line: "01" | "flex" | "shield" | "daily";
  category: Category;
  status: ProductStatus;
  cover?: string;
  hasPage: boolean;
  views?: ProductView[];
  colors?: { asset: string; options: { id: ColorId; swatch: string; from: number; to: number }[] };
  /** reserved for a future real model; when set, ProductExperience can swap renderers */
  model?: { src: string; format: "glb" | "gltf" };
};

export const products: Product[] = [
  {
    slug: "evork-01",
    line: "01",
    category: "coveralls",
    status: "development",
    cover: "EVK_01_HERO_PRODUCT",
    hasPage: true,
    views: [
      {
        id: "front",
        asset: "EVK_01_HERO_PRODUCT",
        hem: 0.9155,
        hotspots: [
          { id: "collar", x: 57, y: 8.6 },
          { id: "chest", x: 40, y: 17.6 },
          { id: "mesh", x: 41, y: 24.5 },
          { id: "bands", x: 69.5, y: 31.2 },
          { id: "sleeve", x: 71, y: 22 },
        ],
      },
      {
        id: "perspective",
        asset: "EVK_02_PRODUCT_PERSPECTIVE",
        hem: 0.9045,
        hotspots: [
          { id: "chest", x: 51.5, y: 15.8 },
          { id: "mesh", x: 37.5, y: 22 },
          { id: "sleeve", x: 66.5, y: 17 },
          { id: "bands", x: 54.5, y: 69.5 },
        ],
      },
      {
        id: "rear",
        asset: "EVK_03_PRODUCT_REAR",
        hem: 0.929,
        hotspots: [
          { id: "yoke", x: 50, y: 8.5 },
          { id: "waist", x: 49.5, y: 31 },
          { id: "rearPockets", x: 41, y: 40 },
          { id: "bands", x: 49, y: 69.5 },
        ],
      },
    ],
    colors: {
      asset: "EVK_04_COLOR_SYSTEM",
      options: [
        { id: "orange", swatch: "#ff6b18", from: 0, to: 28.6 },
        { id: "carbon", swatch: "#26282b", from: 28.6, to: 50.4 },
        { id: "navy", swatch: "#1d2f66", from: 50.4, to: 72.2 },
        { id: "graphite", swatch: "#666a6e", from: 72.2, to: 100 },
      ],
    },
  },
  { slug: "flex-shirt", line: "flex", category: "shirts", status: "concept", cover: "EVK_17_TECHNICAL_SHIRTS", hasPage: false },
  { slug: "flex-trousers", line: "flex", category: "trousers", status: "concept", cover: "EVK_18_PERFORMANCE_PANTS", hasPage: false },
  { slug: "shield-outerwear", line: "shield", category: "outerwear", status: "concept", cover: "EVK_19_TECHNICAL_OUTERWEAR", hasPage: false },
  { slug: "daily", line: "daily", category: "daily", status: "concept", hasPage: false },
];

export const categories: Category[] = ["coveralls", "shirts", "trousers", "outerwear", "daily"];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
export const evork01 = products[0];
