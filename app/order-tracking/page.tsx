import React, { Suspense } from "react";
import type { Metadata } from "next";
import { OrderTrackingClient } from "@/components/OrderTrackingClient";

export const metadata: Metadata = {
  title: "Order Confirmation & Tracking",
  description:
    "Track your seasonal date palm jaggery order status across Dhaka and nationwide.",
};

export default function OrderTrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-muted">
          Loading order tracking...
        </div>
      }
    >
      <OrderTrackingClient />
    </Suspense>
  );
}
