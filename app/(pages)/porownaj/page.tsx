import type { Metadata } from "next";
import { CompareContent } from "./CompareContent";

export const metadata: Metadata = {
  title: "Porównaj produkty — WYROBY",
};

export default function ComparePage() {
  return <CompareContent />;
}
