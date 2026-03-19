import Link from "next/link";
import { ArrowUpRight, LifeBuoy, MessageSquareText, ShieldAlert } from "lucide-react";

import { faqItems, mockSupportThreads, supportTopics } from "@/data/storefront";

export default function SupportPage() {
  return (
    <div className="section-space">
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
            <p className="eyebrow">Support center</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Help surfaces that feel product-aware</h1>
            <p className="mt-4 text-base leading-8 text-slate-300">
              The support area in this demo is designed to feel operational, not decorative. It is shaped for FAQ depth, ticket routing, and onboarding help.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: LifeBuoy, label: "Article-first support" },
                { icon: MessageSquareText, label: "Ticket-ready layouts" },
                { icon: ShieldAlert, label: "Clear maintenance messaging" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-[1.2rem] border border-white/10 bg-slate-950/35 px-4 py-4 text-slate-200">
                  <item.icon className="size-4 text-cyan-300" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Response framing</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "Priority desk targets same-day replies for active customers.",
                  "Billing and delivery issues route with order context attached.",
                  "Setup questions can branch into article-first flows before tickets.",
                  "Maintenance or release windows surface as trust-friendly status blocks.",
                ].map((item) => (
                  <div key={item} className="rounded-[1.2rem] border border-white/10 bg-white/5 px-4 py-3">
                    <p className="text-sm leading-7 text-slate-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              {supportTopics.map((topic) => (
                <article key={topic.title} className="card-surface rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
                  <h2 className="text-lg font-semibold text-white">{topic.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{topic.text}</p>
                </article>
              ))}
            </div>

            <div className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <div className="flex items-center gap-3">
                <ArrowUpRight className="size-4 text-cyan-300" />
                <h2 className="text-xl font-semibold text-white">Recent support activity</h2>
              </div>
              <div className="mt-5 space-y-4">
                {mockSupportThreads.map((thread) => (
                  <div key={thread.subject} className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="font-medium text-white">{thread.subject}</p>
                        <p className="mt-1 text-sm text-slate-400">{thread.channel}</p>
                      </div>
                      <div className="text-left md:text-right">
                        <p className="text-sm font-medium text-cyan-200">{thread.status}</p>
                        <p className="mt-1 text-sm text-slate-400">{thread.updated}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-6">
              <p className="eyebrow">Frequently asked</p>
              <div className="mt-5 space-y-4">
                {faqItems.map((item) => (
                  <div key={item.question} className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                    <p className="font-medium text-white">{item.question}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Link href="/account" className="card-surface rounded-[1.6rem] border border-white/10 bg-white/6 p-5 transition hover:border-white/20">
                <p className="text-lg font-semibold text-white">Open account demo</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  View how downloads, plans, and support history can connect after purchase.
                </p>
              </Link>
              <Link href="/checkout" className="card-surface rounded-[1.6rem] border border-white/10 bg-white/6 p-5 transition hover:border-white/20">
                <p className="text-lg font-semibold text-white">See checkout flow</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Follow the frontend purchase journey from order summary to success state.
                </p>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
