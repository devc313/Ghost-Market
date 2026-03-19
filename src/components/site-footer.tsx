import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-slate-950/75">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-6">
        <div>
          <p className="eyebrow">Ghost Market</p>
          <h3 className="mt-4 max-w-sm text-2xl font-semibold text-white">
            A premium storefront demo for gaming-adjacent digital products.
          </h3>
          <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
            This project is a frontend-only concept designed to feel polished, structured, and ready for a future commerce backend.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["Premium UI", "Mock checkout", "Account UX", "Support flows"].map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">Navigation</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/account">Account</Link>
            <Link href="/support">Support</Link>
            <Link href="/checkout">Checkout</Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">Built for extension</p>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Product pages, account areas, and support surfaces are all shaped so real auth, payments, and order history can be added later without a full redesign.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-300">
            <p>Current direction: premium commerce shell with believable post-purchase UX.</p>
            <p>Next-ready areas: auth, live billing, admin content tooling, and ticket workflows.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
