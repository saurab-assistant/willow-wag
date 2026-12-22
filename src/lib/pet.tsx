"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import type { PetProfile } from "./petfit";
export * from "./petfit";

interface PetCtx {
  pet: PetProfile | null;
  ready: boolean;
  savePet: (p: PetProfile) => void;
  clearPet: () => void;
}

const Ctx = createContext<PetCtx | null>(null);
export const usePet = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("pet");
  return c;
};

const KEY = "ww-pet-profile";

export function PetProvider({ children }: { children: ReactNode }) {
  const [pet, setPet] = useState<PetProfile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw) as PetProfile;
        if (p && p.species && p.size && p.chew) setPet({ ...p, name: p.name || "" });
      }
    } catch {}
    setReady(true);
  }, []);

  const savePet = useCallback((p: PetProfile) => {
    setPet(p);
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  }, []);
  const clearPet = useCallback(() => {
    setPet(null);
    try { localStorage.removeItem(KEY); } catch {}
  }, []);

  const value = useMemo(() => ({ pet, ready, savePet, clearPet }), [pet, ready, savePet, clearPet]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
