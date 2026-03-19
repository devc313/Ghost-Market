import Link from "next/link";
import { ArrowRight, Dot, Sparkles } from "lucide-react";

import type { ProductEntry } from "@/data/storefront";

type ProductCardProps = {
  product: ProductEntry;
  onPreview?: (product: ProductEntry) => void;
};

export function ProductCard({ product, onPreview }: ProductCardProps) {
  return (
    <article className="card-surface group flex h-full flex-col rounded-[1.8rem] border border-white/10 bg-white/6 p-6">
      <div className={`rounded-[1.4rem] border border-white/10 bg-gradient-to-br ${product.accent} p-5`}>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-slate-950/40 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-100">
            <Sparkles className="size-3.5" />
            {product.status}
          </span>
          <span className="text-sm font-medium text-white/80">{product.priceFrom}</span>
        </div>
        <p className="mt-10 text-sm uppercase tracking-[0.24em] text-white/55">{product.game}</p>
        <h3 className="mt-3 text-2xl font-semibold text-white">{product.title}</h3>
        <p className="mt-3 max-w-sm text-sm leading-6 text-white/78">{product.excerpt}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/14 bg-slate-950/35 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white">
            {product.category}
          </span>
          <span className="rounded-full border border-white/14 bg-slate-950/35 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white">
            {product.updateCadence}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-slate-200"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Delivery</p>
          <p className="mt-2 text-sm font-medium text-white">{product.delivery}</p>
        </div>
        <div className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-4">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Support</p>
          <p className="mt-2 text-sm font-medium text-white">{product.supportLevel}</p>
        </div>
      </div>

      <ul className="mt-5 space-y-2 text-sm text-slate-300">
        {product.highlights.slice(0, 2).map((highlight) => (
          <li key={highlight} className="flex items-start gap-2">
            <Dot className="mt-0.5 size-4 shrink-0 text-cyan-300" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-3">
          {onPreview ? (
            <button
              type="button"
              onClick={() => onPreview(product)}
              className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-slate-200 transition hover:border-white/20 hover:text-white"
            >
              Quick preview
            </button>
          ) : null}
          <Link
            href={`/shop/${product.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/12 px-4 py-2 text-sm font-medium text-white transition hover:bg-cyan-300/20"
          >
            View product
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
