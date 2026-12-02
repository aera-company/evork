import generated from "./assets.generated.json";
import regenerated from "./assets.v2.json";
import type { Locale } from "./i18n";

/**
 * Central asset map. IDs are stable (EVK_01 … EVK_20): replacing a preview
 * with a regenerated render only needs a new file in ASSETS/ and a run of
 * scripts/build_assets.py. Nothing here is upscaled; `status: "preview"`
 * images are low-resolution crops and must never be shown full screen.
 */
export type AssetStatus = "native" | "preview";
export type Asset = {
  id: string;
  src: string;
  original: string;
  width: number;
  height: number;
  status: AssetStatus;
  group: string;
  cutout?: { src: string; bbox: number[] };
  alt: Record<Locale, string>;
  use: string;
};

type Gen = Omit<Asset, "alt" | "use">;
const gen = generated as unknown as Record<string, Gen>;
/**
 * V02 regenerations (ASSETS/v2). They replace a preview by id without touching
 * the original pack: same EVK id, new file, status becomes "native".
 */
const v2 = regenerated as Record<string, { src: string; width: number; height: number; original: string }>;

const meta: Record<string, { alt: Record<Locale, string>; use: string }> = {
  EVK_01_HERO_PRODUCT: { use: "hero, product front", alt: { en: "Orange coverall, front view. Concept render", pt: "Macacão laranja, vista frontal. Render conceitual" } },
  EVK_02_PRODUCT_PERSPECTIVE: { use: "hero push-in, product angle", alt: { en: "Orange coverall, three-quarter view. Concept render", pt: "Macacão laranja, vista em três quartos. Render conceitual" } },
  EVK_03_PRODUCT_REAR: { use: "product rear", alt: { en: "Orange coverall, rear view. Concept render", pt: "Macacão laranja, vista de costas. Render conceitual" } },
  EVK_04_COLOR_SYSTEM: { use: "colour selector", alt: { en: "Coverall in four proposed colors. Concept render", pt: "Macacão em quatro cores propostas. Render conceitual" } },
  EVK_05_FABRIC_ARCHITECTURE: { use: "match cut, material chapter", alt: { en: "Macro of an orange woven fabric. Concept visualization", pt: "Macro de um tecido laranja em trama. Visualização conceitual" } },
  EVK_06_FIBER_STRUCTURE: { use: "material chapter, second scale", alt: { en: "Macro of interlaced orange fibers. Concept visualization", pt: "Macro de fibras laranja entrelaçadas. Visualização conceitual" } },
  EVK_07_MATERIAL_IN_MOTION: { use: "material body", alt: { en: "Orange fabric folding. Concept preview", pt: "Tecido laranja em dobra. Preview conceitual" } },
  EVK_08_CONSTRUCTION_DETAIL: { use: "material body", alt: { en: "Zipper and seam detail on orange fabric. Concept preview", pt: "Detalhe de zíper e costura em tecido laranja. Preview conceitual" } },
  EVK_09_THE_HUMAN: { use: "human chapter", alt: { en: "Worker in a hard hat and orange workwear looking up. AI concept", pt: "Trabalhador de capacete e uniforme laranja olhando para cima. Conceito de IA" } },
  EVK_10_HUMAN_DIVERSITY: { use: "human chapter", alt: { en: "Worker in a hard hat and safety glasses in profile. AI concept", pt: "Trabalhadora de capacete e óculos de proteção, de perfil. Conceito de IA" } },
  EVK_11_MOVEMENT: { use: "human chapter", alt: { en: "Worker in an orange coverall climbing industrial stairs. AI concept", pt: "Trabalhador de macacão laranja subindo uma escada industrial. Conceito de IA" } },
  EVK_12_THE_TEAM: { use: "human chapter, closing", alt: { en: "Three workers in orange coveralls walking on a platform. AI concept", pt: "Três trabalhadores de macacão laranja caminhando em uma plataforma. Conceito de IA" } },
  EVK_13_OFFSHORE_SCALE: { use: "industries", alt: { en: "Worker in an orange coverall on an offshore deck at dusk. AI concept", pt: "Trabalhador de macacão laranja no convés de uma plataforma ao entardecer. Conceito de IA" } },
  EVK_14_INDUSTRIAL_ARCHITECTURE: { use: "industries", alt: { en: "Worker in an orange coverall walking between industrial pipework. AI concept", pt: "Trabalhador de macacão laranja caminhando entre tubulações industriais. Conceito de IA" } },
  EVK_15_EXTREME_CONDITIONS: { use: "industries", alt: { en: "Worker in an orange coverall facing rain on a coastal site. AI concept", pt: "Trabalhador de macacão laranja sob chuva em uma área costeira. Conceito de IA" } },
  EVK_16_BEYOND_OFFSHORE: { use: "industries", alt: { en: "Worker walking through an industrial plant at sunset. AI concept", pt: "Trabalhador caminhando em uma planta industrial ao pôr do sol. Conceito de IA" } },
  EVK_17_TECHNICAL_SHIRTS: { use: "portfolio, catalog", alt: { en: "Orange technical shirt concept", pt: "Conceito de camisa técnica laranja" } },
  EVK_18_PERFORMANCE_PANTS: { use: "portfolio, catalog", alt: { en: "Graphite performance trousers concept", pt: "Conceito de calça de performance grafite" } },
  EVK_19_TECHNICAL_OUTERWEAR: { use: "portfolio, catalog", alt: { en: "Graphite technical jacket concept", pt: "Conceito de jaqueta técnica grafite" } },
  EVK_20_WORKWEAR_SYSTEM: { use: "portfolio", alt: { en: "Concept lineup of coverall, shirts, trousers and jackets", pt: "Conjunto conceitual de macacão, camisas, calças e jaquetas" } },
};

export const assets: Record<string, Asset> = Object.fromEntries(
  Object.entries(gen).map(([id, g]) => [
    id,
    { ...g, ...(v2[id] ? { ...v2[id], status: "native" as AssetStatus } : null), alt: meta[id]?.alt ?? { en: "Concept render", pt: "Render conceitual" }, use: meta[id]?.use ?? "alternate, not used in V01" },
  ]),
);

export function asset(id: string): Asset {
  const a = assets[id];
  if (!a) throw new Error(`Unknown asset ${id}`);
  return a;
}
