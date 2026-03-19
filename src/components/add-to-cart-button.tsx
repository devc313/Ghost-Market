"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart-provider";

type AddToCartButtonProps = {
  slug: string;
  title: string;
  game: string;
  planName: string;
  cadence: string;
  unitPrice: string;
};

export function AddToCartButton({
  slug,
  title,
  game,
  planName,
  cadence,
  unitPrice,
}: AddToCartButtonProps) {
  const { addLine } = useCart();

  return (
    <button
      type="button"
      onClick={() => addLine({ slug, title, game, planName, cadence, unitPrice })}
      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/12 px-5 py-3 text-sm font-medium text-white transition hover:bg-cyan-300/20"
    >
      <ShoppingBag className="size-4" />
      Add to mock cart
    </button>
  );
}
