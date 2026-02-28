import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RecentItem = {
  slug: string;
  name: string;
  image: string;
  price: number;
  artisan: string;
  viewedAt: number;
};

type RecentlyViewedStore = {
  items: RecentItem[];
  addItem: (item: Omit<RecentItem, "viewedAt">) => void;
  getItems: () => RecentItem[];
  clearItems: () => void;
};

const MAX_ITEMS = 8;

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        set((state) => {
          const filtered = state.items.filter((i) => i.slug !== item.slug);
          return {
            items: [{ ...item, viewedAt: Date.now() }, ...filtered].slice(0, MAX_ITEMS),
          };
        });
      },
      getItems: () => get().items,
      clearItems: () => set({ items: [] }),
    }),
    { name: "wyroby-recently-viewed" }
  )
);
