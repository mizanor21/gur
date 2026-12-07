"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  MessageCircle,
  Package,
  Search,
  Truck,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatBDT, formatDate } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

const STEPS: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
];

export function OrderTrackingClient() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get("order") ?? "";
  const isJustConfirmed = searchParams.get("confirmed") === "1";

  const { orders, settings } = useStore();
  const [query, setQuery] = useState(initialOrderId);
  const [submittedQuery, setSubmittedQuery] = useState(initialOrderId);

  const matchedOrder = useMemo(() => {
    const clean = submittedQuery.trim().toLowerCase();
    if (!clean) return null;
    return (
      orders.find(
        (o) =>
          o.id.toLowerCase() === clean ||
          o.phone.replace(/\D/g, "").includes(clean.replace(/\D/g, "")) &&
            clean.replace(/\D/g, "").length >= 6
      ) ?? null
    );
  }, [orders, submittedQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query);
  };

  const activeStepIdx = matchedOrder
    ? STEPS.indexOf(matchedOrder.status)
    : -1;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {isJustConfirmed && matchedOrder && (
        <div className="mb-8 rounded-sm border border-success/40 bg-success/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-harvest-rise">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-6 w-6 text-success shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-xl text-forest">
                Order {matchedOrder.id} Confirmed!
              </h2>
              <p className="mt-1 text-sm text-charcoal/85">
                Thank you, {matchedOrder.customerName}. We have logged your winter batch order and will confirm dispatch shortly via SMS / WhatsApp.
              </p>
            </div>
          </div>
          <a
            href={`${settings.whatsappHref}%20Order%20ID:%20${matchedOrder.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-forest px-4 py-2.5 text-xs font-semibold text-cream hover:bg-forest-hover"
          >
            <MessageCircle className="h-4 w-4 text-amber" />
            <span>Confirm on WhatsApp</span>
          </a>
        </div>
      )}

      <div className="border-b border-hairline pb-7">
        <h1 className="font-serif text-3xl sm:text-4xl text-forest">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm sm:text-base text-muted">
          Enter your Order ID (for example <span className="font-semibold text-forest tabular-nums">TGS-26018</span>) or phone number to view live fulfillment progress.
        </p>

        <form onSubmit={handleSearch} className="mt-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Order ID (e.g. TGS-26018) or Phone Number"
              className="w-full rounded-sm border border-hairline bg-soft-white pl-10 pr-4 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-sm bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
          >
            Track Order
          </button>
        </form>

        {/* Quick demo shortcuts */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>Recent orders:</span>
          {orders.slice(0, 3).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setQuery(o.id);
                setSubmittedQuery(o.id);
              }}
              className="rounded-sm border border-hairline bg-soft-white px-2.5 py-1 text-forest hover:border-jaggery tabular-nums"
            >
              {o.id} ({o.status})
            </button>
          ))}
        </div>
      </div>

      {/* Result */}
      {submittedQuery && !matchedOrder && (
        <div className="mt-8 rounded-sm border border-hairline bg-soft-white p-8 text-center">
          <p className="font-serif text-lg text-forest">
            No order found for &ldquo;{submittedQuery}&rdquo;
          </p>
          <p className="mt-1.5 text-sm text-muted">
            Double-check your Order ID or reach our WhatsApp support for quick assistance.
          </p>
        </div>
      )}

      {matchedOrder && (
        <div className="mt-8 rounded-sm border border-hairline bg-soft-white p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
            <div>
              <p className="font-serif text-2xl text-forest tabular-nums">
                {matchedOrder.id}
              </p>
              <p className="mt-1 text-xs text-muted">
                Placed on {formatDate(matchedOrder.createdAt)} • Payment:{" "}
                <strong className="text-forest">
                  {matchedOrder.paymentMethod} ({matchedOrder.paymentStatus})
                </strong>
              </p>
            </div>
            <span
              className={`rounded-sm px-3 py-1.5 text-xs font-semibold ${
                matchedOrder.status === "Cancelled"
                  ? "bg-danger/15 text-danger"
                  : matchedOrder.status === "Delivered"
                    ? "bg-success/15 text-success"
                    : "bg-amber-soft text-forest"
              }`}
            >
              {matchedOrder.status}
            </span>
          </div>

          {/* 5-Stage Progress Bar */}
          {matchedOrder.status !== "Cancelled" && (
            <div>
              <div className="grid grid-cols-5 gap-2">
                {STEPS.map((step, idx) => {
                  const done = idx <= activeStepIdx;
                  return (
                    <div key={step} className="space-y-2">
                      <div
                        className={`h-2 rounded-full transition-colors ${
                          done ? "bg-forest" : "bg-hairline"
                        }`}
                      />
                      <p
                        className={`text-[11px] sm:text-xs font-medium ${
                          done ? "text-forest font-semibold" : "text-muted"
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-xs text-muted flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-jaggery" />
                <span>
                  Updating an order status inside{" "}
                  <Link href="/admin" className="underline text-forest font-medium">
                    Store Admin
                  </Link>{" "}
                  updates this tracker immediately.
                </span>
              </p>
            </div>
          )}

          {/* Items + Address */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-hairline pt-6">
            <div className="md:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-forest flex items-center gap-1.5">
                <Package className="h-4 w-4 text-jaggery" />
                <span>Items in this parcel</span>
              </p>
              <ul className="divide-y divide-hairline border border-hairline rounded-sm bg-cream/50 px-4">
                {matchedOrder.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 py-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm bg-linen">
                      <Image
                        src={item.image}
                        alt={item.productName}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-forest truncate">
                        {item.productName}
                      </p>
                      <p className="text-xs text-muted tabular-nums">
                        {item.weight} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-forest tabular-nums">
                      {formatBDT(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 space-y-4">
              <div className="rounded-sm border border-hairline bg-cream/60 p-4 text-sm space-y-1.5">
                <p className="text-xs font-semibold text-forest">
                  Delivery Destination
                </p>
                <p className="font-medium text-charcoal">
                  {matchedOrder.customerName}
                </p>
                <p className="text-xs text-muted tabular-nums">
                  {matchedOrder.phone}
                </p>
                <p className="text-xs text-muted">
                  {matchedOrder.address}, {matchedOrder.district} (
                  {matchedOrder.deliveryZone})
                </p>
              </div>

              <dl className="rounded-sm border border-hairline bg-cream/60 p-4 text-xs space-y-2">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="tabular-nums font-medium">
                    {formatBDT(matchedOrder.subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Delivery</dt>
                  <dd className="tabular-nums font-medium">
                    {matchedOrder.deliveryFee === 0
                      ? "Free"
                      : formatBDT(matchedOrder.deliveryFee)}
                  </dd>
                </div>
                {matchedOrder.discount > 0 && (
                  <div className="flex justify-between text-success">
                    <dt>Discount</dt>
                    <dd className="tabular-nums font-medium">
                      −{formatBDT(matchedOrder.discount)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between border-t border-hairline pt-2 text-sm font-bold text-forest">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatBDT(matchedOrder.total)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
