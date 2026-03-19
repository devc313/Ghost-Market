"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, Sparkles, X } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import type { ProductEntry } from "@/data/storefront";

type CatalogBrowserProps = {
  products: ProductEntry[];
};

export function CatalogBrowser({ products }: CatalogBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeGame, setActiveGame] = useState("All");
  const [activeStatus, setActiveStatus] = useState("All");
  const [sortMode, setSortMode] = useState("featured");
  const [previewProduct, setPreviewProduct] = useState<ProductEntry | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((product) => product.category)))],
    [products],
  );

  const games = useMemo(
    () => ["All", ...Array.from(new Set(products.map((product) => product.game)))],
    [products],
  );

  const statuses = useMemo(
    () => ["All", ...Array.from(new Set(products.map((product) => product.status)))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesGame = activeGame === "All" || product.game === activeGame;
      const matchesStatus = activeStatus === "All" || product.status === activeStatus;
      const haystack = `${product.title} ${product.game} ${product.category} ${product.tags.join(" ")}`.toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      return matchesCategory && matchesGame && matchesStatus && matchesQuery;
    });

    if (sortMode === "price-asc") {
      return [...result].sort((left, right) => Number(left.priceFrom.replace(/[^0-9.]/g, "")) - Number(right.priceFrom.replace(/[^0-9.]/g, "")));
    }

    if (sortMode === "price-desc") {
      return [...result].sort((left, right) => Number(right.priceFrom.replace(/[^0-9.]/g, "")) - Number(left.priceFrom.replace(/[^0-9.]/g, "")));
    }

    if (sortMode === "updates") {
      return [...result].sort((left, right) => left.updateCadence.localeCompare(right.updateCadence));
    }

    return result;
  }, [activeCategory, activeGame, activeStatus, products, query, sortMode]);

  const activeFilters = [activeCategory, activeGame, activeStatus].filter((value) => value !== "All");
  const hasFilters = activeFilters.length > 0 || query.trim().length > 0 || sortMode !== "featured";

  return (
    <div className="space-y-8">
      <div className="card-surface rounded-[1.8rem] border border-white/10 bg-white/6 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <SlidersHorizontal className="size-4 text-cyan-300" />
              <span>Refine the catalog view</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white">Browse by category, game, status, and price rhythm</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Visible products", value: String(filteredProducts.length).padStart(2, "0") },
              { label: "Active filters", value: String(activeFilters.length).padStart(2, "0") },
              { label: "Sort mode", value: sortMode === "featured" ? "Base" : "Custom" },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
                <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by product, game, or category"
              className="w-full rounded-full border border-white/10 bg-slate-950/50 px-11 py-3 text-sm text-white outline-none transition focus:border-cyan-300/40 focus:ring-4 focus:ring-cyan-300/10"
            />
          </div>

          <label className="flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">
            <span>Sort</span>
            <select
              value={sortMode}
              onChange={(event) => setSortMode(event.target.value)}
              className="w-full bg-transparent text-white outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="updates">Update cadence</option>
            </select>
          </label>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/25 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Category</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      isActive
                        ? "border-cyan-300/30 bg-cyan-300/12 text-white"
                        : "border-white/10 bg-white/6 text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/25 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Game</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {games.map((game) => {
                const isActive = activeGame === game;
                return (
                  <button
                    key={game}
                    type="button"
                    onClick={() => setActiveGame(game)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      isActive
                        ? "border-cyan-300/30 bg-cyan-300/12 text-white"
                        : "border-white/10 bg-white/6 text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {game}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.4rem] border border-white/10 bg-slate-950/25 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Status</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {statuses.map((status) => {
                const isActive = activeStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setActiveStatus(status)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      isActive
                        ? "border-cyan-300/30 bg-cyan-300/12 text-white"
                        : "border-white/10 bg-white/6 text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          {hasFilters ? (
            <>
              {activeFilters.map((filter) => (
                <span key={filter} className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-slate-200">
                  {filter}
                </span>
              ))}
              {query.trim() ? (
                <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-slate-200">
                  Search: {query.trim()}
                </span>
              ) : null}
              {sortMode !== "featured" ? (
                <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-slate-200">
                  Sort: {sortMode}
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setActiveGame("All");
                  setActiveStatus("All");
                  setQuery("");
                  setSortMode("featured");
                }}
                className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1 text-slate-300 transition hover:border-white/20 hover:text-white"
              >
                Clear filters
              </button>
            </>
          ) : (
            <span className="text-slate-400">Showing the full catalog with featured ordering.</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="eyebrow">Catalog results</p>
          <h3 className="mt-3 text-3xl font-semibold text-white">Products ready for preview and detail exploration</h3>
        </div>
        <div className="rounded-[1.4rem] border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-300">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-cyan-300" />
            <span>Quick preview is enabled for every card in this grid.</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.slug} product={product} onPreview={setPreviewProduct} />
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="card-surface rounded-[1.8rem] border border-white/10 bg-white/6 p-8 text-center text-slate-300">
          No products matched that filter combination. Adjust the search or switch back to All.
        </div>
      ) : null}

      {previewProduct ? (
        <>
          <div className="fixed inset-0 z-40 bg-slate-950/65" onClick={() => setPreviewProduct(null)} />
          <div className="fixed inset-x-4 top-1/2 z-50 mx-auto w-full max-w-3xl -translate-y-1/2">
            <div className="card-surface rounded-[2rem] border border-white/10 bg-slate-950/96 p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{previewProduct.game}</p>
                  <h3 className="mt-4 text-3xl font-semibold text-white">{previewProduct.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{previewProduct.overview}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewProduct(null)}
                  className="rounded-full border border-white/10 bg-white/6 p-2 text-slate-300 transition hover:border-white/20 hover:text-white"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-[1.3rem] border border-white/10 bg-white/6 p-4">
                  <p className="text-sm text-slate-400">From</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{previewProduct.priceFrom}</p>
                </div>
                <div className="rounded-[1.3rem] border border-white/10 bg-white/6 p-4">
                  <p className="text-sm text-slate-400">Delivery</p>
                  <p className="mt-2 text-lg font-semibold text-white">{previewProduct.delivery}</p>
                </div>
                <div className="rounded-[1.3rem] border border-white/10 bg-white/6 p-4">
                  <p className="text-sm text-slate-400">Support</p>
                  <p className="mt-2 text-lg font-semibold text-white">{previewProduct.supportLevel}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Preview areas</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {previewProduct.previewShots.map((shot) => (
                      <div key={shot} className={`rounded-[1.3rem] border border-white/10 bg-gradient-to-br ${previewProduct.accent} p-4`}>
                        <p className="text-sm font-medium text-white">{shot}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Best for</p>
                  <p className="mt-3 text-base font-medium text-white">{previewProduct.audience}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {previewProduct.included.slice(0, 4).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/shop/${previewProduct.slug}`}
                  className="inline-flex items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/12 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20"
                >
                  Open full product page
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewProduct(null)}
                  className="rounded-full border border-white/10 bg-white/6 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
                >
                  Close preview
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
