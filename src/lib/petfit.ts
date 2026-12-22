import type { Product } from "./types";

/* Willow & Wag signature: a persistent pet profile.
   3-tap quiz (species -> size -> chew/energy) -> profile in localStorage ->
   every product card / shop / PDP restates fit for that named animal. */

export type Species = "dog" | "cat" | "both";
export type PetSize = "S" | "M" | "L";
export type ChewStyle = "gentle" | "steady" | "power";

export interface PetProfile {
  name: string;
  species: Species;
  size: PetSize;
  chew: ChewStyle;
}

export type Behaviour = "walk" | "play" | "nap" | "eat";

export const BEHAVIOURS: { key: Behaviour; label: string; blurb: string; facet: string }[] = [
  { key: "walk", label: "Walk", blurb: "Leads, harnesses & adventures", facet: "Walks" },
  { key: "play", label: "Play", blurb: "Toys, fetch & tug favourites", facet: "Play" },
  { key: "nap", label: "Nap", blurb: "Beds, blankets & cosy corners", facet: "Sleep" },
  { key: "eat", label: "Eat", blurb: "Bowls, treats & slow feeders", facet: "Feeding" },
];

interface ProductFitMeta {
  behaviour: Behaviour;
  species: ("dog" | "cat")[];
  /** chew strength the product is built for, where relevant */
  chew?: ChewStyle[];
  /** sizes offered, where the product is sized */
  sizes?: PetSize[];
  note: string;
}

export const PRODUCT_FIT: Record<string, ProductFitMeta> = {
  "cloudnest-bed": { behaviour: "nap", species: ["dog", "cat"], sizes: ["S", "M", "L"], note: "Bolster rim for chin-resters; cover unzips to wash" },
  "trailpup-harness": { behaviour: "walk", species: ["dog"], sizes: ["S", "M", "L"], note: "Front + back clip, four adjustment points" },
  "wander-lead": { behaviour: "walk", species: ["dog"], note: "1.5m recycled climbing rope, locking clip" },
  "fetch-forage-toy": { behaviour: "play", species: ["dog"], chew: ["steady", "power"], sizes: ["S", "M", "L"], note: "Natural rubber core, treat pockets, floats" },
  "slow-feast-bowl": { behaviour: "eat", species: ["dog", "cat"], note: "Weighted stoneware maze, dishwasher safe" },
  "summit-scratcher": { behaviour: "play", species: ["cat"], chew: ["steady", "power"], note: "80cm sisal post for a full stretch" },
  "salmon-training-treats": { behaviour: "eat", species: ["cat"], note: "Freeze-dried salmon, resealable 100g pouch" },
  "oatmeal-shampoo": { behaviour: "nap", species: ["dog", "cat"], note: "Solid bar, up to 40 washes, plastic-free" },
  "voyager-carrier": { behaviour: "walk", species: ["cat"], note: "Top + side entry, washable fleece pad" },
  "willow-blanket": { behaviour: "nap", species: ["dog", "cat"], note: "Double-sided fleece / cotton twill, 120 × 90cm" },
};

export const chewLabel = (c: ChewStyle) =>
  c === "power" ? "power chewer" : c === "steady" ? "steady chewer" : "gentle chewer";

export const sizeLabel = (s: PetSize) =>
  s === "S" ? "small (under 10kg)" : s === "M" ? "medium (10–25kg)" : "large (25kg+)";

export interface FitVerdict {
  level: "great" | "good" | "check" | "no";
  badge: string;
  detail: string;
}

export function fitFor(product: Product, pet: PetProfile | null): FitVerdict | null {
  if (!pet) return null;
  const meta = PRODUCT_FIT[product.slug];
  if (!meta) return null;
  const name = pet.name.trim() || (pet.species === "cat" ? "your cat" : "your dog");
  const speciesOk = pet.species === "both" || meta.species.includes(pet.species);
  if (!speciesOk) {
    const forWho = meta.species[0] === "cat" ? "cats" : "dogs";
    return {
      level: "no",
      badge: `Made for ${forWho} — not ${name}`,
      detail: `This one is designed for ${forWho}. We would rather say so than sell ${name} the wrong thing.`,
    };
  }
  const sizeNote = meta.sizes
    ? meta.sizes.includes(pet.size)
      ? `Size ${pet.size} fits ${name}`
      : `Check sizing for ${name}`
    : null;
  if (meta.chew) {
    if (meta.chew.includes(pet.chew)) {
      return {
        level: "great",
        badge: `Great for ${name} · ${chewLabel(pet.chew)}`,
        detail: [meta.note, sizeNote].filter(Boolean).join(" · "),
      };
    }
    if (pet.chew === "power") {
      return {
        level: "check",
        badge: `Check first for ${name}`,
        detail: `Built for gentler play than a power chewer usually allows. Supervise, and retire it if pieces start to come away.`,
      };
    }
    return {
      level: "good",
      badge: `Good for ${name} · ${chewLabel(pet.chew)}`,
      detail: [meta.note, sizeNote].filter(Boolean).join(" · "),
    };
  }
  return {
    level: sizeNote ? "great" : "good",
    badge: sizeNote ? `Great for ${name} · size ${pet.size}` : `Good for ${name}`,
    detail: [meta.note, sizeNote].filter(Boolean).join(" · "),
  };
}

