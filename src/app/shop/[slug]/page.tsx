import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock3, Shield, Sparkles } from "lucide-react";

import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductCard } from "@/components/product-card";
import { getProductBySlug, products } from "@/data/storefront";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((entry) => entry.slug !== product.slug).slice(0, 2);
  const recommendedPlan = product.plans[1] ?? product.plans[0];
  const assurancePoints = [
    `Delivery: ${product.delivery}`,
    `Support tier: ${product.supportLevel}`,
    `Updates: ${product.updateCadence}`,
  ];

  return (
    <div className="section-space">
      <div className="container-shell">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
          <ArrowLeft className="size-4" />
          Back to shop
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6">
            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
              <div className={`rounded-[1.7rem] border border-white/10 bg-gradient-to-br ${product.accent} p-6 md:p-7`}>
                <p className="text-sm uppercase tracking-[0.22em] text-white/60">{product.game}</p>
                <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-3xl">
                    <h1 className="text-4xl font-semibold text-white md:text-5xl">{product.title}</h1>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">{product.overview}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-white/14 bg-slate-950/35 px-4 py-3 text-right">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/50">From</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{product.priceFrom}</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {product.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/16 bg-slate-950/35 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 grid gap-3 md:grid-cols-3">
                  {product.previewShots.map((shot) => (
                    <div key={shot} className="rounded-[1.3rem] border border-white/12 bg-slate-950/30 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-white/45">Preview</p>
                      <p className="mt-6 text-lg font-medium text-white">{shot}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                  <p className="text-sm text-slate-400">Update cadence</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{product.updateCadence}</p>
                </div>
                <div className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                  <p className="text-sm text-slate-400">Status</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{product.status}</p>
                </div>
                <div className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                  <p className="text-sm text-slate-400">Best for</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{product.audience}</p>
                </div>
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-6">
                <div className="flex items-center gap-3">
                  <Check className="size-4 text-cyan-300" />
                  <h2 className="text-lg font-semibold text-white">Why this product page converts</h2>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                  {product.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-6">
                <div className="flex items-center gap-3">
                  <Shield className="size-4 text-cyan-300" />
                  <h2 className="text-lg font-semibold text-white">Compatibility and delivery</h2>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[1.1rem] border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Delivery</p>
                    <p className="mt-2 text-lg font-medium text-white">{product.delivery}</p>
                  </div>
                  <div className="rounded-[1.1rem] border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-400">Support</p>
                    <p className="mt-2 text-lg font-medium text-white">{product.supportLevel}</p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                  {product.compatibleWith.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-6">
                <p className="eyebrow">Included</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Everything mapped into the offer</h2>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {product.included.map((item) => (
                    <div key={item} className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                      <p className="text-sm font-medium text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-6">
                <p className="eyebrow">Feature architecture</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Built to scale into a real storefront</h2>
                <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-300">
                  {product.features.map((feature) => (
                    <li key={feature} className="rounded-[1.1rem] border border-white/8 bg-white/4 px-4 py-3">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-6">
              <div className="flex items-center gap-3">
                <Sparkles className="size-4 text-cyan-300" />
                <h2 className="text-lg font-semibold text-white">Plan snapshot</h2>
              </div>
              <div className="mt-5 grid gap-4 lg:grid-cols-3">
                {product.plans.map((plan) => {
                  const isRecommended = plan.name === recommendedPlan.name;

                  return (
                    <div
                      key={plan.name}
                      className={`rounded-[1.3rem] border p-5 ${
                        isRecommended
                          ? "border-cyan-300/25 bg-cyan-300/10"
                          : "border-white/10 bg-white/4"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold text-white">{plan.name}</p>
                          <p className="mt-1 text-sm text-slate-400">{plan.cadence}</p>
                        </div>
                        {isRecommended ? (
                          <span className="rounded-full border border-cyan-300/25 bg-slate-950/35 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-100">
                            Recommended
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-6 text-3xl font-semibold text-white">{plan.price}</p>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{plan.note}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-6">
              <div className="flex items-center gap-3">
                <Clock3 className="size-4 text-cyan-300" />
                <h2 className="text-lg font-semibold text-white">Release timeline</h2>
              </div>
              <div className="mt-5 space-y-4">
                {product.changelog.map((entry) => (
                  <div key={entry.version} className="rounded-[1.2rem] border border-white/8 bg-white/4 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-medium text-white">{entry.version}</p>
                      <p className="text-sm text-slate-400">{entry.date}</p>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{entry.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </section>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">Choose a plan</p>
              <div className="mt-5 space-y-4">
                {product.plans.map((plan) => {
                  const isRecommended = plan.name === recommendedPlan.name;

                  return (
                    <article
                      key={plan.name}
                      className={`rounded-[1.4rem] border p-5 ${
                        isRecommended
                          ? "border-cyan-300/25 bg-cyan-300/10"
                          : "border-white/10 bg-slate-950/35"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                            {isRecommended ? (
                              <span className="rounded-full border border-cyan-300/20 bg-slate-950/35 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-cyan-100">
                                Best value
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 text-sm text-slate-400">{plan.cadence}</p>
                        </div>
                        <p className="text-2xl font-semibold text-white">{plan.price}</p>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{plan.note}</p>
                      <AddToCartButton
                        slug={product.slug}
                        title={product.title}
                        game={product.game}
                        planName={plan.name}
                        cadence={plan.cadence}
                        unitPrice={plan.price}
                      />
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">Purchase confidence</p>
              <div className="mt-5 space-y-3">
                {assurancePoints.map((item) => (
                  <div key={item} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                    <p className="text-sm text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">Included with every tier</p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                {product.included.slice(0, 4).map((item) => (
                  <li key={item} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">FAQ</p>
              <div className="mt-5 space-y-4">
                {product.faqs.map((item) => (
                  <div key={item.question} className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                    <p className="font-medium text-white">{item.question}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <section className="mt-12">
          <div>
            <p className="eyebrow">Related</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">More entries from the catalog</h2>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {relatedProducts.map((entry) => (
              <ProductCard key={entry.slug} product={entry} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
