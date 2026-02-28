"use client";

import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "../../lib/cart-store";

interface AddToCartButtonProps {
  product: {
    id: string;
    slug: string;
    name: string;
    artisan: string;
    price: number;
    image: string;
  };
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);

  function handleAdd() {
    addItem(product);
    toast.success(`Dodano "${product.name}" do koszyka`);
  }

  return (
    <button
      onClick={handleAdd}
      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-[#B8963E] text-[#1C1C1E] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#c9a84c] cursor-pointer"
      style={{ fontFamily: "'Cormorant SC', serif" }}
    >
      <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
      Dodaj do koszyka
    </button>
  );
}
