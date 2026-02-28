"use client";

import { GitCompareArrows } from "lucide-react";
import { useCompareStore, type CompareItem } from "../../lib/compare-store";
import { toast } from "sonner";

type Props = {
  product: CompareItem;
};

export function CompareButton({ product }: Props) {
  const { addItem, removeItem, isInCompare } = useCompareStore();
  const active = isInCompare(product.slug);

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (active) {
      removeItem(product.slug);
      toast.success("Usunięto z porównania");
    } else {
      const added = addItem(product);
      if (added) {
        toast.success("Dodano do porównania");
      } else {
        toast.error("Maks. 3 produkty w porównaniu");
      }
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`p-2 rounded-sm border transition-colors cursor-pointer ${
        active
          ? "border-[#B8963E]/30 bg-[#B8963E]/10 text-[#B8963E]"
          : "border-[#D4C5B0]/10 text-[#D4C5B0]/30 hover:text-[#D4C5B0]/60 hover:border-[#D4C5B0]/20"
      }`}
      aria-label={active ? "Usuń z porównania" : "Porównaj produkt"}
      title={active ? "Usuń z porównania" : "Porównaj"}
    >
      <GitCompareArrows className="h-4 w-4" strokeWidth={1.5} />
    </button>
  );
}
