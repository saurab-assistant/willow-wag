import type { Store } from "./types";
import { willowWag } from "../data/stores/willow-wag";
export const stores: Store[] = [willowWag];
export const getStore = (slug: string) => stores.find((s) => s.slug === slug);
