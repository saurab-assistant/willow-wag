import { notFound } from "next/navigation";
import { storeMeta } from "../../../lib/meta";
import Link from "next/link";
import { getStore } from "../../../lib/stores";
import { ShopGrid } from "../../../components/product";
import { Newsletter } from "../../../components/forms";
export async function generateMetadata({ params }: { params: Promise<{ store: string }> }) { return storeMeta((await params).store, "Shop"); }
export default async function Page({ params, searchParams }: { params: Promise<{ store: string }>; searchParams: Promise<{ routine?: string }> }) {
  const store = getStore((await params).store); if (!store) notFound();
  const routine = (await searchParams).routine;
  const facetFor: Record<string, string> = { walk: "Walks", play: "Play", nap: "Sleep", eat: "Feeding" };
  const initialFacet = routine && facetFor[routine] ? facetFor[routine] : "All";
  const routineTitle = routine ? routine[0].toUpperCase() + routine.slice(1) : null;
  return (<>
    <div className="wrap page-hero">
      <p className="crumbs"><Link href={`/${store.slug}`}>Home</Link> / Shop</p>
      <h1 className="display">{routineTitle ? `${routineTitle} things` : "Shop everything"}</h1>
      <p>{store.tagline} {store.products.length} products — filter by type, collection or price. Free shipping over ${store.freeShipOver}.</p>
    </div>
    <div className="wrap" style={{ paddingBottom: "5rem" }}><ShopGrid key={initialFacet} store={store} products={store.products} initialFacet={initialFacet} /></div>
    <Newsletter store={store} />
  </>);
}
