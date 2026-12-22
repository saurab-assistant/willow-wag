"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import type { Product, Store } from "../lib/types";
import { useCart } from "../lib/cart";
import { money } from "../lib/format";
import { variantPrice } from "../lib/pricing";
import {
  BEHAVIOURS, Behaviour, ChewStyle, PetProfile, PetSize, Species,
  chewLabel, fitFor, sizeLabel, usePet, PRODUCT_FIT,
} from "../lib/pet";

/* ---------- fit badge (every card, shop, PDP) ---------- */
export function FitBadge({ product }: { product: Product }) {
  const { pet } = usePet();
  const fit = fitFor(product, pet);
  if (!fit) return null;
  return (
    <p className={`fit-badge fit-${fit.level}`}>
      <span aria-hidden="true">{fit.level === "no" ? "✕" : fit.level === "check" ? "!" : "✓"}</span>
      {fit.badge}
    </p>
  );
}

export function ProfileStrip({ store }: { store: Store }) {
  const { pet, clearPet } = usePet();
  if (!pet) {
    return (
      <div className="profile-strip">
        <p><b>Shopping for a particular pet?</b> Take the 3-tap quiz and every card will tell you if it fits them.</p>
        <Link className="btn accent small" href={`/${store.slug}#quiz`}>Start the quiz</Link>
      </div>
    );
  }
  const name = pet.name.trim() || "Your pet";
  return (
    <div className="profile-strip on" role="status">
      <p>
        <span className="paw-dot" aria-hidden="true">●</span>
        Showing fit for <b>{name}</b> — {pet.species === "both" ? "dog & cat household" : pet.species},{" "}
        {sizeLabel(pet.size)}, {chewLabel(pet.chew)}. Badges on every card are for {name}.
      </p>
      <span className="profile-actions">
        <Link className="link-arrow" href={`/${store.slug}#quiz`}>Retake quiz</Link>
        <button className="link-arrow" onClick={clearPet}>Clear profile</button>
      </span>
    </div>
  );
}

/* ---------- the 3-tap quiz: the one focal hero element ---------- */
const SPECIES_OPTS: { value: Species; label: string; sub: string }[] = [
  { value: "dog", label: "A dog", sub: "Walks, fetch, sofa theft" },
  { value: "cat", label: "A cat", sub: "Scratch, nap, judge quietly" },
  { value: "both", label: "Both!", sub: "A full clubhouse household" },
];
const SIZE_OPTS: { value: PetSize; label: string; sub: string }[] = [
  { value: "S", label: "Small", sub: "Under 10kg · Chihuahua to cat" },
  { value: "M", label: "Medium", sub: "10–25kg · spaniel, collie, big cat" },
  { value: "L", label: "Large", sub: "25kg+ · Labrador and up" },
];
const CHEW_OPTS: { value: ChewStyle; label: string; sub: string }[] = [
  { value: "gentle", label: "Gentle", sub: "Carries toys, rarely destroys" },
  { value: "steady", label: "Steady", sub: "Plays hard, toys mostly survive" },
  { value: "power", label: "Power chewer", sub: "Toys have a short, happy life" },
];

export function QuizCard({ store }: { store: Store }) {
  const { pet, savePet, clearPet } = usePet();
  const [step, setStep] = useState(0); // 0 species, 1 size, 2 chew, 3 done
  const [species, setSpecies] = useState<Species | null>(null);
  const [size, setSize] = useState<PetSize | null>(null);
  const [chew, setChew] = useState<ChewStyle | null>(null);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const touchX = useRef<number | null>(null);

  const finish = (c: ChewStyle) => {
    setChew(c);
    setStep(3);
  };
  const save = () => {
    if (!species || !size || !chew) return;
    savePet({ name: name.trim(), species, size, chew });
    setEditing(false);
  };
  const restart = () => {
    setStep(0); setSpecies(null); setSize(null); setChew(null); setEditing(true);
  };

  const showResult = pet && !editing;
  const displayName = pet?.name.trim() || "your pet";

  return (
    <div
      className="quiz-card"
      id="quiz"
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touchX.current === null || showResult) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (dx > 56 && step > 0 && step < 3) setStep(step - 1); // swipe back
        touchX.current = null;
      }}
    >
      <span className="tape tape-a" aria-hidden="true" />
      <span className="quiz-sticker" aria-hidden="true">3 taps!</span>
      {showResult ? (
        <div className="quiz-done">
          <p className="quiz-kicker">Clubhouse member</p>
          <h2 className="quiz-title">Meet {displayName}.</h2>
          <ul className="quiz-profile" aria-label={`${displayName}'s profile`}>
            <li>{pet.species === "both" ? "Dog & cat household" : pet.species === "dog" ? "Dog" : "Cat"}</li>
            <li>{sizeLabel(pet.size)}</li>
            <li>{chewLabel(pet.chew)}</li>
          </ul>
          <p className="quiz-sub">
            Every card in the shop now carries a fit badge for {displayName} — size, chew strength
            and species, stated plainly. No guessing, no wrong-size returns.
          </p>
          <div className="quiz-ctas">
            <Link className="btn accent" href={`/${store.slug}/shop`}>
              Shop for {displayName} →
            </Link>
            <button className="btn ghost" onClick={restart}>Retake</button>
            <button className="btn ghost" onClick={() => { clearPet(); restart(); }}>Clear</button>
          </div>
          <p className="quiz-note">Saved on this device only. Change it any time.</p>
        </div>
      ) : step < 3 ? (
        <div>
          <p className="quiz-kicker">The 30-second quiz · step {step + 1} of 3</p>
          <h2 className="quiz-title">
            {step === 0 && "Who are we shopping for?"}
            {step === 1 && "How big are they?"}
            {step === 2 && "How do they play?"}
          </h2>
          <p className="quiz-sub">
            {step === 0 && "Pick one and we will tailor every badge, size and box pick to your animal."}
            {step === 1 && "Weight beats breed for sizing. Between bands? Size up — straps adjust down."}
            {step === 2 && "Chew style decides which toys we will — and will not — recommend."}
          </p>
          <div className="quiz-opts" role="group" aria-label={`Quiz step ${step + 1}`}>
            {step === 0 && SPECIES_OPTS.map(o => (
              <button key={o.value} className={`quiz-opt ${species === o.value ? "on" : ""}`}
                aria-pressed={species === o.value}
                onClick={() => { setSpecies(o.value); setStep(1); }}>
                <span className="quiz-opt-label">{o.label}</span>
                <span className="quiz-opt-sub">{o.sub}</span>
                <span className="quiz-opt-arrow" aria-hidden="true">→</span>
              </button>
            ))}
            {step === 1 && SIZE_OPTS.map(o => (
              <button key={o.value} className={`quiz-opt ${size === o.value ? "on" : ""}`}
                aria-pressed={size === o.value}
                onClick={() => { setSize(o.value); setStep(2); }}>
                <span className="quiz-opt-label">{o.label}</span>
                <span className="quiz-opt-sub">{o.sub}</span>
                <span className="quiz-opt-arrow" aria-hidden="true">→</span>
              </button>
            ))}
            {step === 2 && CHEW_OPTS.map(o => (
              <button key={o.value} className={`quiz-opt ${chew === o.value ? "on" : ""}`}
                aria-pressed={chew === o.value}
                onClick={() => finish(o.value)}>
                <span className="quiz-opt-label">{o.label}</span>
                <span className="quiz-opt-sub">{o.sub}</span>
                <span className="quiz-opt-arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
          <div className="quiz-foot">
            <span className="quiz-dots" aria-hidden="true">
              {[0, 1, 2].map(i => <i key={i} className={i <= step ? "on" : ""} />)}
            </span>
            {step > 0
              ? <button className="link-arrow" onClick={() => setStep(step - 1)}>← Back</button>
              : <span className="quiz-note">No sign-up. Saved on this device.</span>}
          </div>
        </div>
      ) : (
        <div className="quiz-done">
          <p className="quiz-kicker">One last thing</p>
          <h2 className="quiz-title">What is their name?</h2>
          <p className="quiz-sub">
            {species === "both" ? "Dog & cat household" : species === "dog" ? "A dog" : "A cat"} ·{" "}
            {size && sizeLabel(size)} · {chew && chewLabel(chew)}. Add a name and the badges
            will use it — “Great for Milo · power chewer”.
          </p>
          <label className="quiz-name-label" htmlFor="pet-name">Pet name (optional)</label>
          <input
            id="pet-name" className="input quiz-name" value={name} maxLength={24}
            placeholder="Milo" autoComplete="off"
            onChange={e => setName(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") save(); }}
          />
          <div className="quiz-ctas">
            <button className="btn accent" onClick={save}>
              Save {name.trim() ? `${name.trim()}'s` : "their"} profile →
            </button>
            <button className="btn ghost" onClick={() => setStep(2)}>← Back</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Build-a-Box routine tray ---------- */
const BOX_PICKS: Record<Behaviour, string[]> = {
  walk: ["trailpup-harness", "wander-lead", "voyager-carrier"],
  play: ["fetch-forage-toy", "summit-scratcher"],
  nap: ["cloudnest-bed", "willow-blanket", "oatmeal-shampoo"],
  eat: ["slow-feast-bowl", "salmon-training-treats"],
};

function boxVariant(p: Product, pet: PetProfile | null) {
  const sel = p.variants.map(v => {
    if (pet && /size/i.test(v.name) && v.options.includes(pet.size)) return pet.size;
    return v.options[0];
  });
  return {
    label: p.variants.map((v, i) => `${v.name}: ${sel[i]}`).join(" · "),
    price: variantPrice(p.price, p.variants, sel),
  };
}

export function BuildBox({ store }: { store: Store }) {
  const { add, setDrawerOpen, showToast } = useCart();
  const { pet } = usePet();
  const bySlug = useMemo(() => new Map(store.products.map(p => [p.slug, p])), [store]);
  const [picks, setPicks] = useState<Record<Behaviour, string | null>>({
    walk: null, play: null, nap: null, eat: null,
  });
  const chosen = BEHAVIOURS
    .map(b => (picks[b.key] ? bySlug.get(picks[b.key]!) : undefined))
    .filter((p): p is Product => !!p);
  const total = chosen.reduce((a, p) => a + boxVariant(p, pet).price, 0);
  const name = pet?.name.trim();
  const full = chosen.length === 4;

  const addBox = () => {
    if (!chosen.length) return;
    chosen.forEach(p => {
      const v = boxVariant(p, pet);
      add({ slug: p.slug, name: p.name, price: v.price, image: p.images[0], variant: v.label }, 1, false);
    });
    showToast(full ? `Full routine box added${name ? ` for ${name}` : ""}` : `${chosen.length} box pick${chosen.length > 1 ? "s" : ""} added`);
    setTimeout(() => setDrawerOpen(true), 350);
  };

  return (
    <div className="box-builder">
      <div className="box-slots">
        {BEHAVIOURS.map(b => (
          <fieldset key={b.key} className={`box-slot slot-${b.key}`}>
            <legend>
              <span className="slot-label">{b.label}</span>
              <span className="slot-blurb">{b.blurb}</span>
            </legend>
            <div className="slot-opts">
              {BOX_PICKS[b.key].map(slug => {
                const p = bySlug.get(slug);
                if (!p) return null;
                const fit = fitFor(p, pet);
                const on = picks[b.key] === slug;
                return (
                  <button
                    key={slug}
                    className={`slot-opt ${on ? "on" : ""}`}
                    aria-pressed={on}
                    onClick={() => setPicks({ ...picks, [b.key]: on ? null : slug })}
                  >
                    <span className="slot-thumb">
                      <Image src={p.images[0]} alt="" fill sizes="56px" />
                    </span>
                    <span className="slot-opt-text">
                      <b>{p.name}</b>
                      <span>{money(boxVariant(p, pet).price)}{fit && fit.level !== "no" ? ` · ✓ for ${name || "your pet"}` : fit ? " · not for your pet" : ""}</span>
                    </span>
                    <span className="slot-check" aria-hidden="true">{on ? "✓" : "+"}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <aside className="box-tray" aria-live="polite">
        <p className="tray-title">{name ? `${name}'s box` : "Your box"}</p>
        <div className="tray-cells" aria-hidden="true">
          {BEHAVIOURS.map(b => (
            <span key={b.key} className={`tray-cell cell-${b.key} ${picks[b.key] ? "filled" : ""}`}>
              {b.label}
            </span>
          ))}
        </div>
        {chosen.length === 0 ? (
          <p className="tray-empty">
            Tragically empty. Pick one thing per part of the day — walk, play, nap, eat —
            and the whole routine ships together.
          </p>
        ) : (
          <ul className="tray-list">
            {chosen.map(p => (
              <li key={p.slug}>
                <span>{p.name}</span>
                <b>{money(boxVariant(p, pet).price)}</b>
              </li>
            ))}
          </ul>
        )}
        <p className="tray-total">
          <span>{full ? "Full routine · free shipping unlocked" : `${chosen.length} of 4 slots filled`}</span>
          <b>{money(total)}</b>
        </p>
        <button className="btn accent tray-add" onClick={addBox} disabled={!chosen.length}>
          {full ? `Add the whole box — ${money(total)}` : chosen.length ? `Add ${chosen.length} pick${chosen.length > 1 ? "s" : ""} to cart` : "Pick something first"}
        </button>
        <p className="tray-note">
          Sizes follow {name ? `${name}'s` : "your pet's"} profile where a product is sized.
          Promo {store.promoCode} still works at checkout.
        </p>
      </aside>
    </div>
  );
}

export { PRODUCT_FIT };
