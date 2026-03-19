"use client";

import { useState } from "react";
import { ArrowUpRight, Download, Layers2, LifeBuoy, ReceiptText, Sparkles } from "lucide-react";

import {
  accountStats,
  mockActivityFeed,
  mockDownloads,
  mockOrders,
  mockSubscriptions,
  mockSupportThreads,
} from "@/data/storefront";

const tabs = ["Overview", "Orders", "Downloads", "Plans", "Support"] as const;

type DashboardTab = (typeof tabs)[number];

const panelClass = "rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5";

export function AccountDashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("Overview");

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => {
          const isActive = tab === activeTab;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-cyan-300/30 bg-cyan-300/12 text-white"
                  : "border-white/10 bg-white/6 text-slate-300 hover:border-white/20 hover:text-white"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {activeTab === "Overview" ? (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {accountStats.map((stat) => (
              <div key={stat.label} className="card-surface rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className={`${panelClass} space-y-4`}>
              <div className="flex items-center gap-3">
                <Sparkles className="size-4 text-cyan-300" />
                <h2 className="text-xl font-semibold text-white">Account pulse</h2>
              </div>
              <div className="grid gap-3">
                {mockSubscriptions.slice(0, 2).map((plan) => (
                  <div key={plan.name} className="rounded-[1.2rem] border border-white/10 bg-white/4 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-white">{plan.name}</p>
                        <p className="mt-1 text-sm text-slate-400">{plan.perk}</p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-slate-950/40 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-200">
                        {plan.status}
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-slate-300">Renews on {plan.renewal}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${panelClass} space-y-4`}>
              <div className="flex items-center gap-3">
                <ArrowUpRight className="size-4 text-cyan-300" />
                <h2 className="text-xl font-semibold text-white">Recent activity</h2>
              </div>
              <div className="space-y-3">
                {mockActivityFeed.map((item) => (
                  <div key={item.title} className="rounded-[1.2rem] border border-white/10 bg-white/4 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-white">{item.title}</p>
                        <p className="mt-2 text-sm leading-7 text-slate-300">{item.detail}</p>
                      </div>
                      <p className="text-sm text-slate-400">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : null}

      {activeTab === "Orders" ? (
        <div className={`${panelClass} space-y-4`}>
          <div className="flex items-center gap-3">
            <ReceiptText className="size-4 text-cyan-300" />
            <h2 className="text-xl font-semibold text-white">Order history</h2>
          </div>
          {mockOrders.map((order) => (
            <div key={order.id} className="rounded-[1.3rem] border border-white/10 bg-white/4 p-4">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-medium text-white">{order.product}</p>
                  <p className="mt-1 text-sm text-slate-400">{order.id}</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-sm font-medium text-cyan-200">{order.status}</p>
                  <p className="mt-1 text-sm text-slate-400">{order.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "Downloads" ? (
        <div className={`${panelClass} space-y-4`}>
          <div className="flex items-center gap-3">
            <Download className="size-4 text-cyan-300" />
            <h2 className="text-xl font-semibold text-white">Download vault</h2>
          </div>
          {mockDownloads.map((item) => (
            <div key={item.id} className="rounded-[1.3rem] border border-white/10 bg-white/4 p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-medium text-white">{item.product}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.id} • {item.build}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-sm font-medium text-cyan-200">{item.status}</p>
                  <p className="mt-1 text-sm text-slate-400">Access until {item.expires}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "Plans" ? (
        <div className="grid gap-4 xl:grid-cols-3">
          {mockSubscriptions.map((plan) => (
            <div key={plan.name} className={`${panelClass} h-full`}>
              <div className="flex items-center gap-3">
                <Layers2 className="size-4 text-cyan-300" />
                <p className="font-medium text-white">{plan.name}</p>
              </div>
              <p className="mt-5 text-3xl font-semibold text-white">{plan.status}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{plan.perk}</p>
              <p className="mt-5 text-sm text-slate-400">Renewal window: {plan.renewal}</p>
            </div>
          ))}
        </div>
      ) : null}

      {activeTab === "Support" ? (
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className={`${panelClass} space-y-4`}>
            <div className="flex items-center gap-3">
              <LifeBuoy className="size-4 text-cyan-300" />
              <h2 className="text-xl font-semibold text-white">Support threads</h2>
            </div>
            {mockSupportThreads.map((thread) => (
              <div key={thread.subject} className="rounded-[1.3rem] border border-white/10 bg-white/4 p-4">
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

          <div className={`${panelClass} space-y-4`}>
            <p className="eyebrow">Fast actions</p>
            <h2 className="text-3xl font-semibold text-white">Support routes that feel ready for production</h2>
            <div className="space-y-3">
              {[
                "Open a billing request with renewal context prefilled.",
                "Jump into setup help with recent download history attached.",
                "Route product questions into a changelog-aware support queue.",
              ].map((item) => (
                <div key={item} className="rounded-[1.2rem] border border-white/10 bg-white/4 px-4 py-3">
                  <p className="text-sm leading-7 text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
