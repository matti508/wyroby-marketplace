import type { Metadata } from "next";
import { CartContent } from "./CartContent";

export const metadata: Metadata = {
  title: "Koszyk — WYROBY",
  description: "Twój koszyk zakupowy na WYROBY.",
};

export default function CartPage() {
  return <CartContent />;
}
