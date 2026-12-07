"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatBDT } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    products,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    settings,
    locale,
  } = useStore();

  if (!cartOpen) return null;

  const remainingForFree = Math.max(
    0,
    settings.freeDeliveryThreshold - cartSubtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((cartSubtotal / settings.freeDeliveryThreshold) * 100)
  );

  const enriched = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return { item, product, variant };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="fixed inset-0 bg-charcoal/45 transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-soft-white border-l border-hairline shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-forest" />
            <h2 className="font-serif text-lg text-forest">
              {locale === "bn" ? "আপনার ব্যাগ" : "Your Basket"}
            </h2>
            <span className="text-xs text-muted tabular-nums">
              ({enriched.reduce((s, e) => s + e.item.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-charcoal hover:bg-linen"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {enriched.length > 0 && (
          <div className="border-b border-hairline bg-cream px-5 py-3">
            <p className="text-xs text-forest font-medium">
              {remainingForFree === 0
                ? locale === "bn"
                  ? "আপনি ফ্রি ডেলিভারি পেয়েছেন!"
                  : "You have unlocked complimentary nationwide delivery."
                : locale === "bn"
                  ? `ফ্রি ডেলিভারির জন্য আরও ${formatBDT(remainingForFree)} যোগ করুন`
                  : `Add ${formatBDT(remainingForFree)} more for complimentary delivery`}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-hairline">
              <div
                className="h-full bg-jaggery transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {enriched.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-linen text-forest mb-4">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="font-serif text-lg text-forest">
                {locale === "bn" ? "আপনার ব্যাগ খালি" : "Your basket is empty"}
              </p>
              <p className="mt-2 max-w-xs text-sm text-muted">
                {locale === "bn"
                  ? "শীতের খাঁটি পাটালি, ঝোলা বা গুড়ের গুঁড়ো বেছে নিন।"
                  : "Explore our small-batch Patali, Jhola, and Powder Gur."}
              </p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-2.5 text-sm font-medium text-cream hover:bg-forest-hover transition-colors"
              >
                <span>{locale === "bn" ? "গুড় দেখুন" : "Browse the Harvest"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {enriched.map(({ item, product, variant }) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="relative h-22 w-20 shrink-0 overflow-hidden rounded-sm border border-hairline bg-cream"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="font-medium text-sm text-forest hover:text-jaggery leading-snug block"
                        >
                          {locale === "bn" ? product.nameBn : product.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted">
                          Pack: {variant.weight} • {formatBDT(variant.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.variantId)
                        }
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-muted hover:text-danger transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-sm border border-hairline bg-cream">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(
                              item.productId,
                              item.variantId,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-forest hover:bg-linen"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(
                              item.productId,
                              item.variantId,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-forest hover:bg-linen"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-forest tabular-nums">
                        {formatBDT(variant.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Checkout CTA */}
        {enriched.length > 0 && (
          <div className="border-t border-hairline bg-cream px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">
                {locale === "bn" ? "মোট (ডেলিভারি ব্যতীত)" : "Subtotal"}
              </span>
              <span className="font-serif text-lg font-bold text-forest tabular-nums">
                {formatBDT(cartSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              Cash on Delivery, bKash, Nagad & card options available at checkout.
            </p>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-sm bg-forest px-5 py-3.5 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
            >
              <span>
                {locale === "bn" ? "অর্ডার সম্পন্ন করুন" : "Proceed to Checkout"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
