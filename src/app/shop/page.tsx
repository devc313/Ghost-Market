import Link from "next/link";

import { CatalogBrowser } from "@/components/catalog-browser";
import { SectionHeading } from "@/components/section-heading";
import { categories, products } from "@/data/storefront";

export default function ShopPage() {
  return (
    <div className="section-space">
      <div className="container-shell">
        <div className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow">Catalog shell</p>
              <h1 className="mt-4 text-4xl font-semibold text-white">Explore a premium storefront catalog with deeper filtering and stronger product rhythm</h1>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
                This collection browser uses mock data, but the browsing logic is shaped like a real commerce surface:
                filters, sorting, preview states, and product detail pathways that already feel ready for a backend.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
              {[
                { value: String(products.length).padStart(2, "0"), label: "Products", detail: "Flagship, subscription, and bundle narratives." },
                { value: String(categories.length).padStart(2, "0"), label: "Categories", detail: "Different merchandising patterns across the catalog." },
                { value: "Live", label: "Preview state", detail: "Quick preview modal and richer detail routing already wired in." },
              ].map((item) => (
                <div key={item.label} className="rounded-[1.4rem] border border-white/10 bg-slate-950/35 p-4">
                  <p className="text-3xl font-semibold text-white">{item.value}</p>
                  <p className="mt-2 text-sm font-medium text-slate-100">{item.label}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/checkout"
              className="inline-flex items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/12 px-6 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20"
            >
              See checkout journey
            </Link>
            <Link
              href="/account"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
            >
              Open account demo
            </Link>
          </div>
        </div>

        <SectionHeading
          eyebrow="Catalog"
          title="Explore a storefront catalog with real frontend filtering"
          description="The grid below runs on mock data but behaves like a real collection browser. Search, filter, and inspect the merchandising flow."
        />

        <div className="mt-10">
          <CatalogBrowser products={products} />
        </div>
      </div>
    </div>
  );
}
