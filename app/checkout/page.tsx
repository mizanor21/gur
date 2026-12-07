"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Lock,
  ShoppingBag,
  Smartphone,
  Tag,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { BANGLADESH_DISTRICTS } from "@/lib/seed-data";
import { formatBDT } from "@/lib/format";
import type { DeliveryZone, PaymentMethod } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    products,
    cartSubtotal,
    settings,
    evaluateCoupon,
    placeOrder,
    locale,
  } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [district, setDistrict] = useState("Dhaka");
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>("Dhaka Metro");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("COD");
  const [notes, setNotes] = useState("");

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string>("");
  const [couponFeedback, setCouponFeedback] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);
  const [formError, setFormError] = useState<string>("");

  const enriched = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        if (!product || !variant) return null;
        return { item, product, variant };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [cart, products]);

  const deliveryFee =
    cartSubtotal >= settings.freeDeliveryThreshold
      ? 0
      : settings.deliveryFees[deliveryZone];

  const couponEval = appliedCoupon
    ? evaluateCoupon(appliedCoupon, cartSubtotal)
    : { valid: false, discount: 0, message: "" };
  const discount = couponEval.valid ? couponEval.discount : 0;
  const grandTotal = Math.max(0, cartSubtotal + deliveryFee - discount);

  const handleDistrictChange = (nextDistrict: string) => {
    setDistrict(nextDistrict);
    if (nextDistrict === "Dhaka") {
      setDeliveryZone("Dhaka Metro");
    } else if (nextDistrict === "Gazipur" || nextDistrict === "Narayanganj") {
      setDeliveryZone("Dhaka Suburbs");
    } else {
      setDeliveryZone("Outside Dhaka");
    }
  };

  const handleApplyCoupon = () => {
    const res = evaluateCoupon(couponInput, cartSubtotal);
    setCouponFeedback({ valid: res.valid, message: res.message });
    if (res.valid && res.coupon) {
      setAppliedCoupon(res.coupon.code);
    } else {
      setAppliedCoupon("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError("Please fill in your name, phone number, and delivery address.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setFormError("Please enter a valid Bangladeshi mobile number (e.g. 017XX-XXXXXX).");
      return;
    }

    const order = placeOrder({
      customerName,
      phone,
      address,
      district,
      deliveryZone,
      paymentMethod,
      couponCode: appliedCoupon || undefined,
      notes,
    });

    if (order) {
      router.push(`/order-tracking?order=${encodeURIComponent(order.id)}&confirmed=1`);
    }
  };

  if (enriched.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-linen text-forest mb-4">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h1 className="font-serif text-3xl text-forest">Your basket is empty</h1>
        <p className="mt-2 text-sm text-muted">
          Add Patali, Jhola, or Gur Powder to your basket before checking out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
        >
          <span>Shop the Winter Harvest</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-forest mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Continue Shopping</span>
      </Link>

      <div className="border-b border-hairline pb-6">
        <h1 className="font-serif text-3xl sm:text-4xl text-forest">
          {locale === "bn" ? "সহজ চেকআউট" : "Quick Checkout"}
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Just four delivery details — no account signup required. Pay Cash on Delivery or choose a local wallet.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
      >
        {/* Left: Short Mobile-First Form */}
        <div className="lg:col-span-7 space-y-6">
          <section className="rounded-sm border border-hairline bg-soft-white p-5 sm:p-7 space-y-4">
            <h2 className="font-serif text-xl text-forest">
              1. Delivery Details
            </h2>

            {formError && (
              <div
                role="alert"
                className="rounded-sm border border-danger/40 bg-danger/10 px-4 py-3 text-xs font-medium text-danger"
              >
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-forest mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tariqul Islam"
                  className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-forest mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XX-XXXXXX"
                  className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none tabular-nums"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-address"
                className="block text-xs font-semibold text-forest mb-1.5"
              >
                Full Delivery Address *
              </label>
              <textarea
                id="checkout-address"
                rows={2}
                required
                autoComplete="street-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House, Road, Flat/Floor, Area / Thana"
                className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="checkout-district"
                  className="block text-xs font-semibold text-forest mb-1.5"
                >
                  District *
                </label>
                <select
                  id="checkout-district"
                  value={district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                >
                  {BANGLADESH_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="checkout-zone"
                  className="block text-xs font-semibold text-forest mb-1.5"
                >
                  Delivery Area Rate
                </label>
                <select
                  id="checkout-zone"
                  value={deliveryZone}
                  onChange={(e) =>
                    setDeliveryZone(e.target.value as DeliveryZone)
                  }
                  className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-3 text-sm text-charcoal focus:border-jaggery focus:outline-none"
                >
                  <option value="Dhaka Metro">
                    Dhaka Metro (৳ {settings.deliveryFees["Dhaka Metro"]} • 24–48h)
                  </option>
                  <option value="Dhaka Suburbs">
                    Dhaka Suburbs (৳ {settings.deliveryFees["Dhaka Suburbs"]} • 2–3 days)
                  </option>
                  <option value="Outside Dhaka">
                    Outside Dhaka (৳ {settings.deliveryFees["Outside Dhaka"]} • 2–4 days)
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-semibold text-forest mb-1.5"
              >
                Delivery Note (optional)
              </label>
              <input
                id="checkout-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Call before arrival, or gift note"
                className="w-full rounded-sm border border-hairline bg-cream px-3.5 py-2.5 text-sm text-charcoal focus:border-jaggery focus:outline-none"
              />
            </div>
          </section>

          {/* Payment Method */}
          <section className="rounded-sm border border-hairline bg-soft-white p-5 sm:p-7 space-y-4">
            <h2 className="font-serif text-xl text-forest">
              2. Payment Method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  {
                    id: "COD",
                    label: "Cash on Delivery",
                    desc: "Pay in cash when parcel arrives",
                    icon: Banknote,
                  },
                  {
                    id: "bKash",
                    label: "bKash",
                    desc: "Instant mobile wallet (gateway-ready)",
                    icon: Smartphone,
                  },
                  {
                    id: "Nagad",
                    label: "Nagad",
                    desc: "Fast local wallet (gateway-ready)",
                    icon: Smartphone,
                  },
                  {
                    id: "SSLCommerz",
                    label: "Card / SSLCommerz",
                    desc: "Visa, Mastercard & local banks",
                    icon: CreditCard,
                  },
                ] as const
              ).map((option) => {
                const Icon = option.icon;
                const active = paymentMethod === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaymentMethod(option.id)}
                    className={`flex items-start gap-3 rounded-sm border p-4 text-left transition-colors ${
                      active
                        ? "border-forest bg-forest text-cream"
                        : "border-hairline bg-cream/60 text-forest hover:border-forest"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        active ? "text-amber" : "text-jaggery"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold">{option.label}</p>
                      <p
                        className={`text-xs mt-0.5 ${
                          active ? "text-cream/80" : "text-muted"
                        }`}
                      >
                        {option.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {paymentMethod !== "COD" && (
              <p className="text-xs text-muted bg-linen/70 border border-hairline rounded-sm p-3">
                Online gateway sandbox mode: order will be recorded as pending digital confirmation until live {paymentMethod} merchant credentials are connected by the owner.
              </p>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
          <div className="rounded-sm border border-hairline bg-soft-white p-5 sm:p-6">
            <h2 className="font-serif text-xl text-forest pb-4 border-b border-hairline">
              Order Summary
            </h2>

            <ul className="divide-y divide-hairline my-4">
              {enriched.map(({ item, product, variant }) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="flex items-center gap-3 py-3 first:pt-0"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm border border-hairline bg-linen">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-forest truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted tabular-nums">
                      {variant.weight} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-forest tabular-nums">
                    {formatBDT(variant.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Coupon Code */}
            <div className="border-t border-hairline pt-4">
              <label
                htmlFor="coupon-code"
                className="flex items-center gap-1.5 text-xs font-semibold text-forest mb-2"
              >
                <Tag className="h-3.5 w-3.5 text-jaggery" />
                <span>Have a discount code? (Try WINTER10 or GOMBARD100)</span>
              </label>
              <div className="flex gap-2">
                <input
                  id="coupon-code"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 rounded-sm border border-hairline bg-cream px-3 py-2 text-sm uppercase text-charcoal focus:border-jaggery focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="rounded-sm border border-forest px-4 py-2 text-xs font-semibold text-forest hover:bg-forest hover:text-cream transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponFeedback && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    couponFeedback.valid ? "text-success" : "text-danger"
                  }`}
                >
                  {couponFeedback.message}
                </p>
              )}
            </div>

            {/* Totals */}
            <dl className="mt-5 space-y-2.5 border-t border-hairline pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-medium text-forest tabular-nums">
                  {formatBDT(cartSubtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery ({deliveryZone})</dt>
                <dd className="font-medium text-forest tabular-nums">
                  {deliveryFee === 0 ? (
                    <span className="text-success font-semibold">Free</span>
                  ) : (
                    formatBDT(deliveryFee)
                  )}
                </dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-success">
                  <dt>Discount ({appliedCoupon})</dt>
                  <dd className="font-semibold tabular-nums">
                    −{formatBDT(discount)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between border-t border-hairline pt-3 text-base">
                <dt className="font-serif font-bold text-forest">Total Payable</dt>
                <dd className="font-serif text-xl font-bold text-forest tabular-nums">
                  {formatBDT(grandTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-6 py-4 text-sm font-semibold uppercase tracking-[0.05em] text-cream hover:bg-forest-hover transition-colors"
            >
              <CheckCircle2 className="h-4 w-4 text-amber" />
              <span>Place Order — {formatBDT(grandTotal)}</span>
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted">
              <Lock className="h-3.5 w-3.5 text-jaggery" />
              <span>Order confirmation sent via SMS / WhatsApp</span>
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
