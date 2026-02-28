"use client";

import { useEffect } from "react";
import { useRecentlyViewedStore } from "../../../lib/recently-viewed-store";
import type { Product } from "../../../lib/mock-data";

export function RecentlyViewedTracker({ product }: { product: Product }) {
  const addItem = useRecentlyViewedStore((s) => s.addItem);

  useEffect(() => {
    addItem({
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      artisan: product.artisan,
    });
  }, [product.slug, product.name, product.images, product.price, product.artisan, addItem]);

  return null;
}
