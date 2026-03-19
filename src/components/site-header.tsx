"use client";

import Link from "next/link";
import { Menu, ShieldCheck, ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart-provider";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/account", label: "Account" },
  { href: "/support", label: "Support" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const { closeCart, itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-4 py-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/15 to-white/6 text-cyan-200">
            <ShieldCheck className="size-5" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Vibe Demo</p>
            <p className="text-base font-semibold text-white">Ghost Market</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeCart} className="transition-colors hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-300 lg:block">
            Frontend demo
          </div>
          <div className="hidden rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xs uppercase tracking-[0.24em] text-cyan-100 lg:block">
            Build ready
          </div>
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-white/20 hover:text-white"
          >
            <ShoppingBag className="size-4" />
            Cart
            <span className="rounded-full bg-cyan-300/16 px-2 py-0.5 text-xs text-cyan-100">
              {itemCount}
            </span>
          </button>
          <Link
            href="/shop"
            onClick={closeCart}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cyan-300/18"
          >
            <ShoppingBag className="size-4" />
            Explore
          </Link>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 p-2 text-slate-200 transition hover:border-white/20 hover:text-white md:hidden"
            aria-label="Close overlays"
          >
            <Menu className="size-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
