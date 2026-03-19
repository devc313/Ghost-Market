import Link from "next/link";
import { Compass, Gem, Layers3, Sparkles } from "lucide-react";

import { trustPoints } from "@/data/storefront";

export default function AboutPage() {
  return (
    <div className="section-space">
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
            <p className="eyebrow">About the concept</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">A storefront demo built for future scale</h1>
            <p className="mt-5 text-base leading-8 text-slate-300">
              Ghost Market is a frontend-first concept focused on premium merchandising, clean hierarchy, and the feeling of a store that already knows its own product language.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              The structure is intentionally modular so real authentication, product fulfillment, subscriptions, and support systems can be added later without rewriting the visual core.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <div key={point} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                  <p className="text-sm leading-7 text-slate-300">{point}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            {[
              {
                icon: Gem,
                title: "Visual direction",
                text: "Dark, editorial, slightly aggressive, and premium without falling into generic dashboard patterns.",
              },
              {
                icon: Layers3,
                title: "System thinking",
                text: "Every screen is designed to feel like part of a coherent commerce product rather than isolated landing sections.",
              },
              {
                icon: Compass,
                title: "Extension path",
                text: "The current routes can grow into real auth, checkout, order history, licenses, and content management later.",
              },
            ].map((item) => (
              <article key={item.title} className="card-surface rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
                <item.icon className="size-5 text-cyan-300" />
                <h2 className="mt-4 text-xl font-semibold text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.text}</p>
              </article>
            ))}
          </section>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
            <div className="flex items-center gap-3">
              <Sparkles className="size-4 text-cyan-300" />
              <h2 className="text-2xl font-semibold text-white">Current build foundation</h2>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Landing, catalog, product detail, checkout, support, and account routes are live.",
                "Mock commerce state already supports cart, promo, and success flows.",
                "Product detail pages now carry stronger trust, media, and plan storytelling.",
                "The account area demonstrates orders, downloads, plans, and support states.",
              ].map((item) => (
                <div key={item} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                  <p className="text-sm leading-7 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
            <h2 className="text-2xl font-semibold text-white">Where this can go next</h2>
            <div className="mt-6 space-y-3">
              {[
                "Real authentication and customer identity flow",
                "Live payment integration and webhook-driven order states",
                "Admin-managed product publishing and release notes",
                "Knowledge base, ticketing, and account-bound support automation",
              ].map((item) => (
                <div key={item} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                  <p className="text-sm leading-7 text-slate-300">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/12 px-6 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20"
              >
                Explore catalog
              </Link>
              <Link
                href="/account"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
              >
                Open dashboard demo
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
