import Link from "next/link";
import { CheckCircle2, Download, LifeBuoy, ReceiptText } from "lucide-react";

import { products } from "@/data/storefront";

export default function CheckoutSuccessPage() {
  const followUpProducts = products.slice(1, 3);

  return (
    <div className="section-space">
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-10">
            <CheckCircle2 className="size-10 text-cyan-300" />
            <p className="eyebrow mt-6">Success state</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Demo order completed</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
              This is the mock success screen for the storefront flow. In a real system, this page would branch into delivery, downloads, receipts, and account updates.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                { icon: Download, title: "Delivery ready", text: "Files and plan data can now surface inside the member dashboard." },
                { icon: ReceiptText, title: "Receipt state", text: "A future backend can slot receipts, taxes, and order metadata here." },
                { icon: LifeBuoy, title: "Support branch", text: "Billing and setup help can open directly from the order success path." },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                  <item.icon className="size-4 text-cyan-300" />
                  <p className="mt-4 font-medium text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/account"
                className="inline-flex items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/12 px-6 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20"
              >
                Open account demo
              </Link>
              <Link
                href="/support"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
              >
                Visit support center
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:text-white"
              >
                Return to catalog
              </Link>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">What happens next</p>
              <div className="mt-5 space-y-3">
                {[
                  "Account surfaces reflect the new purchase state immediately.",
                  "Download slots and plan metadata become visible to the user.",
                  "Support and billing routes can branch from the new order context.",
                ].map((item) => (
                  <div key={item} className="rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-3">
                    <p className="text-sm leading-7 text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">Keep browsing</p>
              <div className="mt-5 space-y-3">
                {followUpProducts.map((product) => (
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
          </aside>
        </div>
      </div>
    </div>
  );
}
