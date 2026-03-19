"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { type CartLine, parsePrice } from "@/data/storefront";

const CART_STORAGE_KEY = "ghost-market-cart-v1";

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (line: Omit<CartLine, "quantity" | "id">) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((item) => typeof item?.id === "string");
  } catch {
    return [];
  }
}

function persistCart(lines: CartLine[]) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Keep demo usable even when storage is unavailable.
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    return readStoredCart();
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    persistCart(lines);
  }, [lines]);

  const itemCount = useMemo(
    () => lines.reduce((total, line) => total + line.quantity, 0),
    [lines],
  );

  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + parsePrice(line.unitPrice) * line.quantity, 0),
    [lines],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addLine: (line) => {
        setLines((currentLines) => {
          const lineId = `${line.slug}:${line.planName}`;
          const existingLine = currentLines.find((item) => item.id === lineId);

          if (existingLine) {
            return currentLines.map((item) =>
              item.id === lineId ? { ...item, quantity: item.quantity + 1 } : item,
            );
          }

          return [...currentLines, { ...line, id: lineId, quantity: 1 }];
        });
        setIsOpen(true);
      },
      updateQuantity: (lineId, quantity) => {
        setLines((currentLines) =>
          currentLines
            .map((line) => (line.id === lineId ? { ...line, quantity } : line))
            .filter((line) => line.quantity > 0),
        );
      },
      removeLine: (lineId) => {
        setLines((currentLines) => currentLines.filter((line) => line.id !== lineId));
      },
      clearCart: () => {
        setLines([]);
      },
    }),
    [isOpen, itemCount, lines, subtotal],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

function CartDrawer() {
  const cart = useCart();

  return (
    <>
      <div
        aria-hidden={!cart.isOpen}
        className={`fixed inset-0 z-40 bg-slate-950/60 transition ${
          cart.isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={cart.closeCart}
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-slate-950/96 shadow-2xl backdrop-blur-xl transition-transform duration-300 ${
          cart.isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <p className="eyebrow">Mock cart</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Your storefront flow</h2>
          </div>
          <button
            type="button"
            onClick={cart.closeCart}
            className="rounded-full border border-white/10 bg-white/6 p-2 text-slate-300 transition hover:border-white/20 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {cart.lines.length === 0 ? (
            <div className="card-surface rounded-[1.6rem] border border-white/10 bg-white/6 p-6 text-center">
              <ShoppingBag className="mx-auto size-8 text-cyan-300" />
              <p className="mt-4 text-lg font-medium text-white">Your cart is empty</p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                Add a plan from any product page to start the fake checkout flow.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.lines.map((line) => (
                <article key={line.id} className="card-surface rounded-[1.5rem] border border-white/10 bg-white/6 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-white">{line.title}</p>
                      <p className="mt-1 text-sm text-slate-400">{line.planName} · {line.cadence}</p>
                      <p className="mt-1 text-sm text-slate-500">{line.game}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => cart.removeLine(line.id)}
                      className="rounded-full border border-white/10 bg-white/6 p-2 text-slate-400 transition hover:border-white/20 hover:text-white"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/45 p-1">
                      <button
                        type="button"
                        onClick={() => cart.updateQuantity(line.id, line.quantity - 1)}
                        className="rounded-full p-2 text-slate-300 transition hover:bg-white/8 hover:text-white"
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="min-w-8 text-center text-sm text-white">{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => cart.updateQuantity(line.id, line.quantity + 1)}
                        className="rounded-full p-2 text-slate-300 transition hover:bg-white/8 hover:text-white"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                    <p className="text-lg font-semibold text-white">
                      ${(parsePrice(line.unitPrice) * line.quantity).toFixed(2)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-white/10 px-5 py-5">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>Subtotal</span>
            <span className="text-lg font-semibold text-white">${cart.subtotal.toFixed(2)}</span>
          </div>
          <div className="mt-4 grid gap-3">
            <Link
              href="/checkout"
              onClick={cart.closeCart}
              className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-medium transition ${
                cart.lines.length === 0
                  ? "pointer-events-none border-white/10 bg-white/6 text-slate-500"
                  : "border-cyan-300/20 bg-cyan-300/14 text-white hover:bg-cyan-300/20"
              }`}
            >
              Continue to checkout
            </Link>
            <button
              type="button"
              onClick={cart.clearCart}
              className={`rounded-full border px-5 py-3 text-sm font-medium transition ${
                cart.lines.length === 0
                  ? "pointer-events-none border-white/10 bg-white/6 text-slate-500"
                  : "border-white/10 bg-white/6 text-slate-200 hover:border-white/20 hover:text-white"
              }`}
            >
              Clear cart
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return context;
}
