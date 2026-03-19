"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, CreditCard, ShieldCheck, ShoppingBag, Sparkles, TimerReset } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { parsePrice, products, trustPoints } from "@/data/storefront";

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [promoCode, setPromoCode] = useState("");

  const savings = useMemo(() => {
    return promoCode.trim().toUpperCase() === "VIBE10" ? subtotal * 0.1 : 0;
  }, [promoCode, subtotal]);

  const total = Math.max(subtotal - savings, 0);
  const suggestedProducts = products.filter((product) => !lines.some((line) => line.slug === product.slug)).slice(0, 2);

  async function handleCheckout() {
    if (lines.length === 0 || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    clearCart();
    router.push("/checkout/success");
  }

  if (lines.length === 0) {
    return (
      <div className="section-space">
        <div className="container-shell">
          <div className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-10 text-center">
            <ShoppingBag className="mx-auto size-8 text-cyan-300" />
            <h1 className="mt-5 text-3xl font-semibold text-white">Your checkout is empty</h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-8 text-slate-300">
              Add a product plan from the catalog first, then come back here to preview the full purchase flow.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/12 px-6 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20"
            >
              Go to shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-space">
      <div className="container-shell">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
          <ArrowLeft className="size-4" />
          Continue shopping
        </Link>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
            <p className="eyebrow">Checkout</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Mock payment and delivery flow</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
              This screen is frontend-only, but it demonstrates the final conversion step: order review, promo code handling, and a polished completion state.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "Protected checkout", text: "Trust cues and clear hierarchy for the final conversion step." },
                { icon: TimerReset, title: "Instant delivery", text: "Account unlock and download-ready messaging right after purchase." },
                { icon: Sparkles, title: "Promo-ready", text: "Code input, savings feedback, and bundle-friendly summary blocks." },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                  <item.icon className="size-4 text-cyan-300" />
                  <p className="mt-4 font-medium text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                Full name
                <input className="w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-white outline-none transition focus:border-cyan-300/40 focus:ring-4 focus:ring-cyan-300/10" defaultValue="Alex Mercer" />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                Email address
                <input className="w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-white outline-none transition focus:border-cyan-300/40 focus:ring-4 focus:ring-cyan-300/10" defaultValue="alex@example.com" />
              </label>
              <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
                Promo code
                <input
                  value={promoCode}
                  onChange={(event) => setPromoCode(event.target.value)}
                  placeholder="Try VIBE10"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-white outline-none transition focus:border-cyan-300/40 focus:ring-4 focus:ring-cyan-300/10"
                />
              </label>
            </div>

            <div className="mt-8 grid gap-4 xl:grid-cols-[1fr_0.95fr]">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
                <div className="flex items-center gap-3">
                  <CreditCard className="size-4 text-cyan-300" />
                  <h2 className="text-lg font-semibold text-white">Mock secure payment</h2>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  There is no live payment integration yet. This panel is here to make the frontend flow feel complete and presentation-ready.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Visa", "Mastercard", "PayPal", "Apple Pay"].map((method) => (
                    <span key={method} className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-slate-400">After purchase</p>
                <div className="mt-4 space-y-3">
                  {[
                    "Account delivery activates instantly with order confirmation.",
                    "Download and plan data become visible in the member dashboard.",
                    "Support history can branch from billing, setup, or updates.",
                  ].map((item) => (
                    <div key={item} className="rounded-[1.1rem] border border-white/10 bg-white/5 px-4 py-3">
                      <p className="text-sm leading-7 text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">Order summary</p>
              <div className="mt-5 space-y-4">
                {lines.map((line) => (
                  <div key={line.id} className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-white">{line.title}</p>
                        <p className="mt-1 text-sm text-slate-400">{line.planName} · {line.cadence}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-500">{line.quantity} item(s)</p>
                      </div>
                      <p className="text-lg font-semibold text-white">
                        ${(parsePrice(line.unitPrice) * line.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Demo savings</span>
                  <span>{savings > 0 ? `-$${savings.toFixed(2)}` : "$0.00"}</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleCheckout}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/12 px-6 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20 disabled:cursor-wait disabled:opacity-70"
              >
                {isSubmitting ? "Processing demo order..." : "Complete demo checkout"}
              </button>
            </section>

            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">Trust layer</p>
              <div className="mt-5 space-y-3">
                {trustPoints.slice(0, 3).map((item) => (
                  <div key={item} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                    <p className="text-sm text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            {suggestedProducts.length > 0 ? (
              <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
                <p className="eyebrow">You could also pair</p>
                <div className="mt-5 space-y-3">
                  {suggestedProducts.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/shop/${product.slug}`}
                      className="block rounded-[1.2rem] border border-white/10 bg-slate-950/35 p-4 transition hover:border-white/20"
                    >
                      <p className="font-medium text-white">{product.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{product.game}</p>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{product.excerpt}</p>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
