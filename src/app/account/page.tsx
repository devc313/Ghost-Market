import { Download, Layers2, LifeBuoy } from "lucide-react";

import { AccountDashboard } from "@/components/account-dashboard";

export default function AccountPage() {
  return (
    <div className="section-space">
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="card-surface rounded-[2rem] border border-white/10 bg-white/6 p-8">
            <p className="eyebrow">Account demo</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Member dashboard experience</h1>
            <p className="mt-4 text-base leading-8 text-slate-300">
              This is a mocked account surface showing how active plans, downloads, and support shortcuts could feel once a real backend is added.
            </p>

            <div className="mt-8 grid gap-4">
              {[
                { icon: Layers2, title: "Active products", text: "Quick access to currently owned packages and subscription states." },
                { icon: Download, title: "Downloads", text: "Structured delivery area for files, guides, or client applications." },
                { icon: LifeBuoy, title: "Support", text: "Fast routes into help articles, tickets, and status messaging." },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.3rem] border border-white/10 bg-slate-950/35 p-4">
                  <item.icon className="size-5 text-cyan-300" />
                  <p className="mt-4 font-medium text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <AccountDashboard />
        </div>
      </div>
    </div>
  );
}
