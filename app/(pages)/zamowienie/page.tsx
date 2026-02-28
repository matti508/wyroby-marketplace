import type { Metadata } from "next";
import { OrderTrackingContent } from "./OrderTrackingContent";

export const metadata: Metadata = {
  title: "Śledzenie zamówienia — WYROBY",
};

export default function OrderTrackingPage() {
  return <OrderTrackingContent />;
}
