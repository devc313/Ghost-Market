import Link from "next/link";
import { ArrowRight, LifeBuoy, ShieldCheck, Sparkles, TrendingUp, Zap } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { categories, faqItems, featuredProducts, trustPoints } from "@/data/storefront";

export default function Home() {
  return (
    <div>
      <section className="section-space">
        <div className="container-shell">
          <div className="hero-shell card-surface muted-grid rounded-[2.2rem] border border-white/10 px-6 py-10 md:px-10 md:py-14">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.22em] text-slate-200">
                  <span className="inline-flex size-2 rounded-full bg-cyan-300" />
                  Premium storefront demo
                </div>
                <h1 className="mt-5 max-w-4xl text-balance text-5xl font-semibold tracking-tight text-white md:text-7xl">
                  A sharper digital products storefront with a darker, more premium commerce rhythm.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  Ghost Market is a frontend-only concept shaped like a conversion-focused digital store:
                  premium landing, catalog filtering, structured product pages, account surfaces, and support flows.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/14 px-6 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/22"
                  >
                    Browse catalog
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    href="/checkout"
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
                  >
                    Open checkout demo
                  </Link>
                  <Link
                    href="/account"
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-transparent px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
                  >
                    View account demo
                  </Link>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {trustPoints.map((point) => (
                    <div key={point} className="rounded-[1.4rem] border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                      {point}
                    </div>
                  ))}
                </div>

                <div className="mt-10 grid gap-4 lg:grid-cols-3">
                  {[
                    { value: "03", label: "Hero product archetypes", detail: "Flagship, subscription, and bundle merchandising patterns." },
                    { value: "07", label: "Demo-ready routes", detail: "Landing through checkout, account, support, and brand surfaces." },
                    { value: "Live", label: "Commerce state layer", detail: "Cart, promo, order summary, and post-purchase storytelling." },
                  ].map((item) => (
                    <div key={item.label} className="rounded-[1.4rem] border border-white/10 bg-slate-950/35 p-4">
                      <p className="text-3xl font-semibold text-white">{item.value}</p>
                      <p className="mt-2 text-sm font-medium text-slate-100">{item.label}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                <div className="card-surface rounded-[1.8rem] border border-white/10 bg-white/6 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Why this build works</p>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-100">
                      Conversion-first
                    </span>
                  </div>
                  <div className="mt-5 grid gap-4">
                    {[
                      { icon: ShieldCheck, title: "Structured trust", text: "Designed to make support, cadence, and package clarity feel believable." },
                      { icon: Sparkles, title: "Premium product pages", text: "Product detail views are built for stronger hierarchy and better perceived value." },
                      { icon: LifeBuoy, title: "Support-first UX", text: "Account and support surfaces already feel like part of a larger product system." },
                    ].map((item) => (
                      <div key={item.title} className="flex gap-4 rounded-[1.2rem] border border-white/8 bg-slate-950/40 p-4">
                        <item.icon className="mt-0.5 size-5 shrink-0 text-cyan-300" />
                        <div>
                          <p className="font-medium text-white">{item.title}</p>
                          <p className="mt-1 text-sm leading-6 text-slate-400">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Pages</p>
                    <p className="mt-2 text-3xl font-semibold text-white">05+</p>
                    <p className="mt-2 text-sm text-slate-400">Landing, shop, product detail, account, support, and about.</p>
                  </div>
                  <div className="rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">State</p>
                    <p className="mt-2 text-3xl font-semibold text-white">Mocked</p>
                    <p className="mt-2 text-sm text-slate-400">Frontend-only flows with a data shape that can grow into real commerce.</p>
                  </div>
                </div>

                <div className="rounded-[1.8rem] border border-white/10 bg-gradient-to-br from-cyan-300/12 via-slate-950/80 to-slate-950/60 p-5">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="size-4 text-cyan-300" />
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-300">Merchandising focus</p>
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold text-white">Designed to make every route feel like part of one product story.</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    The landing, catalog, checkout, account, and support surfaces now share the same premium rhythm instead of feeling like isolated demo pages.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Categories"
            title="A storefront shaped around different product stories"
            description="Each category tile represents a different merchandising pattern: flagship offers, subscriptions, and bundles."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {categories.map((category, index) => (
              <article key={category.name} className="card-surface rounded-[1.8rem] border border-white/10 bg-white/6 p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-300">
                    0{index + 1}
                  </span>
                  <Zap className="size-4 text-cyan-300" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold text-white">{category.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{category.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured products"
              title="High-conversion product cards with room for tiers, trust, and depth"
              description="These featured entries set the tone for the catalog and demonstrate three different sales angles."
            />
            <Link href="/shop" className="hidden text-sm font-medium text-slate-200 transition hover:text-white md:inline-flex">
              View full catalog
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="card-surface rounded-[1.9rem] border border-white/10 bg-white/6 p-8">
              <p className="eyebrow">Experience flow</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">From discovery to confidence</h2>
              <div className="mt-8 grid gap-4">
                {[
                  "Browse a polished product grid with category and search interactions.",
                  "Open a premium detail page with plans, release notes, FAQ, and compatibility.",
                  "Move into a mocked account area that feels ready for future auth and billing.",
                ].map((step, index) => (
                  <div key={step} className="rounded-[1.2rem] border border-white/8 bg-slate-950/40 p-4 text-sm leading-7 text-slate-300">
                    <span className="mr-3 inline-flex size-7 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-xs font-semibold text-cyan-100">
                      {index + 1}
                    </span>
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              <div className="card-surface rounded-[1.9rem] border border-white/10 bg-white/6 p-8">
                <p className="eyebrow">FAQ</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Built as a believable frontend demo</h2>
                <div className="mt-8 space-y-4">
                  {faqItems.map((item) => (
                    <div key={item.question} className="rounded-[1.2rem] border border-white/8 bg-slate-950/40 p-4">
                      <p className="font-medium text-white">{item.question}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-400">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Link href="/support" className="card-surface rounded-[1.6rem] border border-white/10 bg-white/6 p-6 transition hover:border-white/20">
                  <p className="text-lg font-semibold text-white">Support that looks operational</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    FAQ depth, recent support activity, and response framing all read like a living product surface.
                  </p>
                </Link>
                <Link href="/about" className="card-surface rounded-[1.6rem] border border-white/10 bg-white/6 p-6 transition hover:border-white/20">
                  <p className="text-lg font-semibold text-white">Brand and roadmap clarity</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    The concept page now explains the visual system, current scope, and clean extension path into a real product.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
