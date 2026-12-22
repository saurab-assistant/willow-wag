import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { Newsletter } from "./forms";
import { ProductCard } from "./product";
import { BuildBox, QuizCard } from "./clubhouse";
import { BEHAVIOURS, PRODUCT_FIT } from "../lib/petfit";
import { Reveal } from "./ui";

/* Clubhouse Scrapbook home.
   Critic rule: ONE focal hero element — the quiz card. The headline is short
   support copy, two polaroids peek from behind the card, and the behaviour
   bento sits below the fold. No full-bleed hero, no poster serif. */

const BENTO_IMG: Record<string, { src: string; alt: string }> = {
  walk: { src: "/img/ww-walk-harness.webp", alt: "Spaniel in a cobalt harness with a tomato rope lead" },
  play: { src: "/img/ww-play-toy.webp", alt: "Corgi holding a large tomato-red fetch ball" },
  nap: { src: "/img/ww-nap-bed.webp", alt: "Border collie curled on a cream bolster bed with a green blanket" },
  eat: { src: "/img/ww-eat-bowl.webp", alt: "Tabby cat beside a large stoneware slow-feeder bowl" },
};

const CLUB_WALL = [
  { src: "/img/ww-play-toy.webp", alt: "Corgi with a red fetch ball", caption: "Biscuit, chief fetch officer", quote: "The ball survived a whole summer of park sessions. The human tired first.", who: "Hannah & Biscuit" },
  { src: "/img/ww-scratcher.webp", alt: "Tabby cat stretching up a sisal scratcher", caption: "Pickle vs the sofa: Pickle wins", quote: "She ignored every scratcher for six years. She uses the Summit daily and the sofa arm is finally safe.", who: "Tomás & Pickle" },
  { src: "/img/ww-walk-harness.webp", alt: "Spaniel in a blue harness", caption: "Mabel, trail division", quote: "Harness survived a year of trail runs, river swims and one memorable fox incident. Still looks new after a wash.", who: "Grace & Mabel" },
  { src: "/img/ww-nap-bed.webp", alt: "Collie on a bolster bed", caption: "Willow, clubhouse founder", quote: "The first bed our senior lab chooses over the sofa. He heads for it every evening, on schedule.", who: "Hannah & Biscuit" },
  { src: "/img/ww-eat-bowl.webp", alt: "Cat beside a slow-feeder bowl", caption: "Dinner, at a civilised pace", quote: "Meals take minutes now instead of seconds, and the bowl stays where we put it.", who: "Priya & Miso" },
  { src: "/img/ww-blanket.webp", alt: "Collie with a draped blanket on a bed", caption: "Sofa: protected. Dog: smug", quote: "The blanket became his spot within a day. Hair shakes off, wash comes up like new.", who: "Dan & Pepper" },
];

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const fromFor = (behaviour: string) => {
    const ps = store.products.filter(p => PRODUCT_FIT[p.slug]?.behaviour === behaviour);
    return ps.length ? Math.min(...ps.map(p => p.price)) : 0;
  };
  const favourites = ["fetch-forage-toy", "trailpup-harness", "cloudnest-bed", "slow-feast-bowl"]
    .map(s => store.products.find(p => p.slug === s)!)
    .filter(Boolean);

  return (
    <div className="clubhouse">
      {/* ---- hero: quiz card is the single focal element ---- */}
      <section className="ww-hero wrap">
        <div className="ww-hero-copy">
          <p className="sticker-label">The clubhouse scrapbook</p>
          <h1 className="ww-h1">Good pets.<br />Great stuff.</h1>
          <p className="ww-sub">
            Beds, harnesses, toys and treats picked for <em>your</em> animal — their size,
            their chew style, their daily routine. Answer three taps and the whole shop
            restates itself around them.
          </p>
          <p className="ww-hero-meta">
            From {money(Math.min(...store.products.map(p => p.price)))} · free shipping over{" "}
            {money(store.freeShipOver)} · {store.promoPct}% off first order with {store.promoCode}
          </p>
          <p className="ww-hero-note" aria-hidden="true">start here, it takes 30 seconds →</p>
        </div>
        <div className="ww-hero-stage">
          <figure className="polaroid polaroid-a" aria-hidden="true">
            <Image src="/img/ww-play-toy.webp" alt="" fill sizes="220px" />
            <figcaption>biscuit approves</figcaption>
          </figure>
          <figure className="polaroid polaroid-b" aria-hidden="true">
            <Image src="/img/ww-eat-bowl.webp" alt="" fill sizes="200px" />
            <figcaption>nap squad, later</figcaption>
          </figure>
          <QuizCard store={store} />
        </div>
      </section>

      {/* ---- behaviour bento (below the fold) ---- */}
      <section className="section wrap" aria-label="Shop by routine">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="sticker-label">Shop the routine</p>
              <h2 className="display">Walk, play, nap, eat. Repeat.</h2>
            </div>
            <Link className="link-arrow" href={`${b}/shop`}>Shop everything →</Link>
          </div>
        </Reveal>
        <div className="bento">
          {BEHAVIOURS.map((beh, i) => (
            <Reveal key={beh.key} delay={i * 70} className={`bento-cell-wrap bento-${beh.key}`}>
              <Link className={`bento-card bento-${beh.key}`} href={`${b}/shop?routine=${beh.key}`}>
                <span className="bento-img">
                  <Image src={BENTO_IMG[beh.key].src} alt={BENTO_IMG[beh.key].alt} fill sizes="(max-width:760px) 92vw, 44vw" />
                </span>
                <span className="bento-copy">
                  <span className="bento-label">{beh.label}</span>
                  <span className="bento-blurb">{beh.blurb}</span>
                  <span className="bento-from">from {money(fromFor(beh.key))} →</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Build-a-Box ---- */}
      <section className="section wrap" id="box" aria-label="Build a box">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="sticker-label">Build-a-Box</p>
              <h2 className="display">One pick per part of the day.</h2>
              <p className="section-sub">
                The routine bundle: a walk thing, a play thing, a nap thing and an eat thing,
                sized to your pet profile and shipped together.
              </p>
            </div>
          </div>
        </Reveal>
        <BuildBox store={store} />
      </section>

      {/* ---- collectible favourites ---- */}
      <section className="section wrap" aria-label="Clubhouse favourites">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="sticker-label">Clubhouse favourites</p>
              <h2 className="display">Chosen by pets. Approved by sofas.</h2>
            </div>
            <Link className="link-arrow" href={`${b}/shop`}>All {store.products.length} products →</Link>
          </div>
        </Reveal>
        <div className="grid-products">
          {favourites.map((p, i) => <ProductCard key={p.slug} store={store} product={p} delay={i * 70} />)}
        </div>
      </section>

      {/* ---- chew + sizing guidance (substance, no clinical claims) ---- */}
      <section className="section wrap" aria-label="Chew strength and sizing guidance">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="sticker-label">Before you buy</p>
              <h2 className="display">Chew strength &amp; sizing, plainly.</h2>
            </div>
          </div>
        </Reveal>
        <div className="guide-grid">
          <div className="guide-card">
            <h3>Which chew strength?</h3>
            <ul className="chew-scale">
              <li><b>Gentle</b><span>Carries toys around, mouths them softly. Plush and rope are fine.</span></li>
              <li><b>Steady</b><span>Plays hard, shakes and tugs, toys mostly survive the month.</span></li>
              <li><b>Power</b><span>Destroys plush in minutes. Choose solid natural rubber, size up, and supervise.</span></li>
            </ul>
            <p className="guide-note">
              No toy is indestructible. Supervise play, and retire anything that starts to
              break into pieces — that rule matters more than any label we print.
            </p>
          </div>
          <div className="guide-card">
            <h3>Sizing by weight &amp; breed</h3>
            <div className="size-table" role="table" aria-label="Size guide">
              <div role="row"><span role="cell"><b>S</b> under 10kg</span><span role="cell">Chihuahua, dachshund, most cats · chest 40–55cm</span></div>
              <div role="row"><span role="cell"><b>M</b> 10–25kg</span><span role="cell">Spaniel, collie, corgi · chest 55–75cm</span></div>
              <div role="row"><span role="cell"><b>L</b> 25kg+</span><span role="cell">Labrador, retriever, shepherd · chest 75–95cm</span></div>
            </div>
            <p className="guide-note">
              Measure the chest just behind the front legs for harnesses. Between sizes, or a
              broad-mouthed breed? Size up — adjustment straps fine-tune the rest. Puppies
              grow fast, so re-check fit monthly.
            </p>
          </div>
          <div className="guide-card">
            <h3>Materials &amp; safety</h3>
            <ul className="guide-list">
              <li>Fetch toy: natural rubber core, BPA-free, dishwasher safe, floats.</li>
              <li>Scratcher: natural sisal wrap (replaceable), weighted tip-resistant base.</li>
              <li>Treats: 100% freeze-dried salmon, nothing added, resealable pouch.</li>
              <li>Bed &amp; blanket: covers unzip and machine wash at 30°C.</li>
              <li>Lead: recycled climbing rope with a locking aluminium clip.</li>
            </ul>
            <p className="guide-note">
              Everything is specified in full on its product page — materials, dimensions
              and care, with nothing mysterious added.
            </p>
          </div>
        </div>
      </section>

      {/* ---- club wall: UGC-style masonry + named testimonials ---- */}
      <section className="section wrap" id="club" aria-label="The club wall">
        <Reveal>
          <div className="section-head">
            <div>
              <p className="sticker-label">The club wall</p>
              <h2 className="display">Real pets, real happy.</h2>
              <p className="section-sub">Pinned up by the humans they own. Names, breeds and verdicts included.</p>
            </div>
            <Link className="link-arrow" href={`${b}/journal`}>Read the journal →</Link>
          </div>
        </Reveal>
        <div className="club-wall">
          {CLUB_WALL.map((c, i) => (
            <Reveal key={c.caption} delay={(i % 3) * 70}>
              <figure className={`club-card club-tilt-${i % 3}`}>
                <span className="club-img">
                  <Image src={c.src} alt={c.alt} fill sizes="(max-width:760px) 92vw, 30vw" />
                </span>
                <figcaption>
                  <span className="club-caption">{c.caption}</span>
                  <span className="club-quote">“{c.quote}”</span>
                  <span className="club-who">{c.who} · verified buyer</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- story strip ---- */}
      <section className="section wrap">
        <div className="story-strip">
          <div className="story-img">
            <Image src="/img/ww-blanket.webp" alt="Willow the collie on her bed with a draped blanket" fill sizes="(max-width:860px) 92vw, 44vw" loading="eager" />
            <span className="tape tape-b" aria-hidden="true" />
          </div>
          <div>
            <p className="sticker-label">Est. by a rescue collie</p>
            <h2 className="display">Started by Willow, who had strong opinions.</h2>
            <p>
              Willow destroyed three beds and slipped two harnesses in her first month home.
              Everything here still has to pass her test: would it survive her, and would she
              choose it? If it cannot be cleaned, repaired or recycled, it does not ship —
              and every order funds shelter bedding for the pets still waiting.
            </p>
            <div className="story-stats">
              {store.story.stats.map(s => (
                <span key={s.label}><b>{s.value}</b>{s.label}</span>
              ))}
            </div>
            <Link className="btn" href={`${b}/about`}>Our story →</Link>
          </div>
        </div>
      </section>

      <Newsletter store={store} />
    </div>
  );
}
