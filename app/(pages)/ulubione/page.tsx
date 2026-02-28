import type { Metadata } from "next";
import { WishlistContent } from "./WishlistContent";

export const metadata: Metadata = {
  title: "Ulubione — WYROBY",
  description: "Twoja lista ulubionych wyrobów na WYROBY.",
};

export default function WishlistPage() {
  return <WishlistContent />;
}
