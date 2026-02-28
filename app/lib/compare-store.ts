import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CompareItem = {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  artisan: string;
  category: string;
  materials: string[];
  shipping: string;
};

type CompareStore = {
  items: CompareItem[];
  addItem: (item: CompareItem) => boolean;
  removeItem: (slug: string) => void;
  isInCompare: (slug: string) => boolean;
  clearAll: () => void;
  totalItems: () => number;
};

const MAX_COMPARE = 3;

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        if (get().items.length >= MAX_COMPARE) return false;
        if (get().items.some((i) => i.slug === item.slug)) return false;
        set((state) => ({ items: [...state.items, item] }));
        return true;
      },
      removeItem: (slug) =>
        set((state) => ({ items: state.items.filter((i) => i.slug !== slug) })),
      isInCompare: (slug) => get().items.some((i) => i.slug === slug),
      clearAll: () => set({ items: [] }),
      totalItems: () => get().items.length,
    }),
    { name: "wyroby-compare" }
  )
);
