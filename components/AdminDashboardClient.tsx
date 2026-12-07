"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  Layers,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShoppingCart,
  Tag,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatBDT, formatDate, slugify } from "@/lib/format";
import type { OrderStatus, Product } from "@/lib/types";

type AdminTab = "products" | "orders" | "customers" | "coupons" | "collections";

const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const IMAGE_PRESETS = [
  { label: "Patali Gur Studio", value: "/images/patali-gur.jpg" },
  { label: "Jhola Gur Jar", value: "/images/jhola-gur.jpg" },
  { label: "Gur Powder Bowl", value: "/images/powder-gur.jpg" },
  { label: "Winter Harvest Hero", value: "/images/hero-gur.jpg" },
];

export function AdminDashboardClient() {
  const {
    products,
    orders,
    coupons,
    collections,
    contactSubmissions,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductVisibility,
    updateVariantStock,
    updateOrderStatus,
    createCoupon,
    toggleCoupon,
    deleteCoupon,
    addCollection,
    toggleCollectionStatus,
    resetDemoData,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>("products");
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>("All");
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  // Add / Edit Product modal state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [pName, setPName] = useState("");
  const [pNameBn, setPNameBn] = useState("");
  const [pCollectionId, setPCollectionId] = useState("the-gur-story");
  const [pCategory, setPCategory] = useState("Patali Gur");
  const [pShortDesc, setPShortDesc] = useState("");
  const [pImage, setPImage] = useState("/images/patali-gur.jpg");
  const [pPrice500, setPPrice500] = useState("450");
  const [pStock500, setPStock500] = useState("20");
  const [pPrice1000, setPPrice1000] = useState("860");
  const [pStock1000, setPStock1000] = useState("10");

  // New Coupon form state
  const [cCode, setCCode] = useState("");
  const [cType, setCType] = useState<"percent" | "fixed">("percent");
  const [cValue, setCValue] = useState("10");
  const [cMinOrder, setCMinOrder] = useState("500");
  const [cDesc, setCDesc] = useState("");

  // New Collection form state
  const [colName, setColName] = useState("");
  const [colNameBn, setColNameBn] = useState("");
  const [colTagline, setColTagline] = useState("");
  const [colDesc, setColDesc] = useState("");

  // Live KPIs
  const totalSales = useMemo(
    () =>
      orders
        .filter((o) => o.status !== "Cancelled")
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const lowStockCount = useMemo(() => {
    let count = 0;
    products.forEach((p) => {
      p.variants.forEach((v) => {
        if (v.stock <= p.lowStockThreshold) count += 1;
      });
    });
    return count;
  }, [products]);

  const customers = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        phone: string;
        district: string;
        orderCount: number;
        totalSpent: number;
        lastOrder: string;
      }
    >();
    orders.forEach((o) => {
      const key = o.phone;
      const existing = map.get(key);
      if (existing) {
        existing.orderCount += 1;
        if (o.status !== "Cancelled") existing.totalSpent += o.total;
        if (o.createdAt > existing.lastOrder) existing.lastOrder = o.createdAt;
      } else {
        map.set(key, {
          name: o.customerName,
          phone: o.phone,
          district: o.district,
          orderCount: 1,
          totalSpent: o.status === "Cancelled" ? 0 : o.total,
          lastOrder: o.createdAt,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [orders]);

  const filteredOrders =
    orderStatusFilter === "All"
      ? orders
      : orders.filter((o) => o.status === orderStatusFilter);

  const openNewProductForm = () => {
    setEditingProduct(null);
    setPName("");
    setPNameBn("");
    setPCollectionId(collections[0]?.id ?? "the-gur-story");
    setPCategory("Patali Gur");
    setPShortDesc("");
    setPImage("/images/patali-gur.jpg");
    setPPrice500("450");
    setPStock500("20");
    setPPrice1000("860");
    setPStock1000("10");
    setShowProductForm(true);
  };

  const openEditProductForm = (product: Product) => {
    setEditingProduct(product);
    setPName(product.name);
    setPNameBn(product.nameBn);
    setPCollectionId(product.collectionId);
    setPCategory(product.category);
    setPShortDesc(product.shortDescription);
    setPImage(product.image);
    setPPrice500(String(product.variants[0]?.price ?? 450));
    setPStock500(String(product.variants[0]?.stock ?? 10));
    setPPrice1000(String(product.variants[1]?.price ?? 860));
    setPStock1000(String(product.variants[1]?.stock ?? 5));
    setShowProductForm(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) return;

    const price500 = Math.max(0, Number(pPrice500) || 450);
    const stock500 = Math.max(0, Number(pStock500) || 0);
    const price1000 = Math.max(0, Number(pPrice1000) || 0);
    const stock1000 = Math.max(0, Number(pStock1000) || 0);

    if (editingProduct) {
      const updatedVariants = editingProduct.variants.map((v, idx) => {
        if (idx === 0) return { ...v, price: price500, stock: stock500 };
        if (idx === 1) return { ...v, price: price1000 || v.price, stock: stock1000 };
        return v;
      });
      updateProduct({
        ...editingProduct,
        name: pName.trim(),
        nameBn: pNameBn.trim() || editingProduct.nameBn,
        collectionId: pCollectionId,
        category: pCategory.trim() || editingProduct.category,
        shortDescription: pShortDesc.trim() || editingProduct.shortDescription,
        image: pImage,
        variants: updatedVariants,
      });
    } else {
      const id = `prod-${Date.now()}`;
      const slug = slugify(pName) || id;
      const variants = [
        {
          id: `${id}-500`,
          weight: "500g",
          weightGrams: 500,
          price: price500,
          stock: stock500,
          sku: `GMB-${slug.slice(0, 4).toUpperCase()}-500`,
        },
      ];
      if (price1000 > 0) {
        variants.push({
          id: `${id}-1000`,
          weight: "1kg",
          weightGrams: 1000,
          price: price1000,
          stock: stock1000,
          sku: `GMB-${slug.slice(0, 4).toUpperCase()}-1000`,
        });
      }
      addProduct({
        id,
        slug,
        collectionId: pCollectionId,
        category: pCategory.trim() || "Patali Gur",
        name: pName.trim(),
        nameBn: pNameBn.trim() || pName.trim(),
        shortDescription:
          pShortDesc.trim() ||
          "Small-batch seasonal product curated by Gombard.",
        shortDescriptionBn:
          pShortDesc.trim() || "গমবার্ডের যত্নে সংগৃহীত মৌসুমি পণ্য।",
        description:
          pShortDesc.trim() ||
          "Added via Gombard Store Admin. Full origin and storage notes configurable per batch.",
        descriptionBn:
          pShortDesc.trim() || "গমবার্ড স্টোর অ্যাডমিন থেকে যুক্ত করা হয়েছে।",
        tastingNotes: ["Small-batch", "Seasonal", "Honest origin"],
        texture: "Natural seasonal finish",
        ingredients: "100% pure seasonal ingredients (confirm per batch).",
        origin: "Bangladesh — Gombard partner producer",
        storage: "Store in a cool, dry airtight jar.",
        shelfLife: "4–6 months",
        shippingEstimate: "Dhaka Metro: 24–48 hrs • Nationwide: 2–4 working days",
        image: pImage,
        gallery: [pImage],
        featured: false,
        visible: true,
        lowStockThreshold: 6,
        harvestSeason: "Current Batch",
        variants,
      });
    }
    setShowProductForm(false);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cCode.trim()) return;
    createCoupon({
      code: cCode.trim().toUpperCase(),
      type: cType,
      value: Math.max(1, Number(cValue) || 10),
      minOrder: Math.max(0, Number(cMinOrder) || 0),
      active: true,
      description:
        cDesc.trim() ||
        `${cType === "percent" ? `${cValue}%` : `৳ ${cValue}`} off orders over ৳ ${cMinOrder}`,
    });
    setCCode("");
    setCDesc("");
  };

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colName.trim()) return;
    addCollection({
      id: slugify(colName) || `col-${Date.now()}`,
      brand: "Gombard",
      name: colName.trim(),
      nameBn: colNameBn.trim() || colName.trim(),
      tagline: colTagline.trim() || "Gombard Collection",
      description:
        colDesc.trim() ||
        "Future Gombard product line managed inside the same storefront.",
      descriptionBn: colDesc.trim() || "গমবার্ডের নতুন পণ্য সম্ভার।",
      status: "active",
    });
    setColName("");
    setColNameBn("");
    setColTagline("");
    setColDesc("");
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Focused Admin Top Bar */}
      <header className="sticky top-0 z-30 bg-forest text-cream border-b border-forest-hover">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-sm border border-cream/25 px-3 py-1.5 text-xs font-medium text-cream hover:bg-cream hover:text-forest transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Storefront</span>
            </Link>
            <div>
              <p className="font-serif text-base font-bold tracking-[0.04em]">
                GOMBARD STORE ADMIN
              </p>
              <p className="text-[11px] text-amber-soft">
                The Gur Story • Catalog, Inventory & Orders
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-sm border border-cream/20 px-3 py-1.5 text-xs text-cream/85 hover:bg-soft-white/10 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset Demo Data</span>
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-sm border border-hairline bg-soft-white p-5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Total Sales</span>
              <TrendingUp className="h-4 w-4 text-jaggery" />
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-forest tabular-nums">
              {formatBDT(totalSales)}
            </p>
            <p className="mt-1 text-xs text-muted">Live across active orders</p>
          </div>

          <div className="rounded-sm border border-hairline bg-soft-white p-5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Orders</span>
              <ShoppingCart className="h-4 w-4 text-jaggery" />
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-forest tabular-nums">
              {orders.length}
            </p>
            <p className="mt-1 text-xs text-muted tabular-nums">
              {orders.filter((o) => o.status === "Pending").length} pending confirmation
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("products")}
            className="text-left rounded-sm border border-hairline bg-soft-white p-5 hover:border-jaggery transition-colors"
          >
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Low Stock SKUs</span>
              <AlertTriangle className="h-4 w-4 text-jaggery" />
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-jaggery tabular-nums">
              {lowStockCount}
            </p>
            <p className="mt-1 text-xs text-muted">Click to restock variants</p>
          </button>

          <div className="rounded-sm border border-hairline bg-soft-white p-5">
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Gombard Lines</span>
              <Layers className="h-4 w-4 text-jaggery" />
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-forest tabular-nums">
              {collections.length}
            </p>
            <p className="mt-1 text-xs text-muted">
              {products.filter((p) => p.visible).length} visible products
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-hairline pb-3"
          role="tablist"
        >
          {(
            [
              { id: "products", label: "Products", icon: Package, count: products.length },
              { id: "orders", label: "Orders", icon: ShoppingCart, count: orders.length },
              { id: "customers", label: "Customers", icon: Users, count: customers.length },
              { id: "coupons", label: "Coupons", icon: Tag, count: coupons.length },
              {
                id: "collections",
                label: "Gombard Collections",
                icon: Layers,
                count: collections.length,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-colors ${
                  active
                    ? "bg-forest border-forest text-cream"
                    : "bg-soft-white border-hairline text-forest hover:border-forest"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                    active ? "bg-amber text-forest" : "bg-linen text-muted"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PRODUCTS */}
        {activeTab === "products" && (
          <section className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl text-forest">
                  Catalog & Inventory
                </h1>
                <p className="text-xs text-muted mt-0.5">
                  Add, edit, hide products, or adjust pack-size stock levels live.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewProductForm}
                className="inline-flex items-center gap-2 rounded-sm bg-forest px-4 py-2.5 text-xs sm:text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-sm border border-hairline bg-soft-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-cream/70 text-xs text-muted">
                    <th className="py-3 px-4 font-semibold">Product</th>
                    <th className="py-3 px-4 font-semibold">Line / Type</th>
                    <th className="py-3 px-4 font-semibold">Variants & Live Stock</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {products.map((p) => {
                    const col = collections.find((c) => c.id === p.collectionId);
                    return (
                      <tr key={p.id} className="hover:bg-cream/40">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-sm border border-hairline bg-linen">
                              <Image
                                src={p.image}
                                alt={p.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-semibold text-forest">{p.name}</p>
                              <p lang="bn" className="text-xs text-muted font-bengali">
                                {p.nameBn}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs">
                          <p className="font-medium text-forest">
                            {col?.name ?? p.collectionId}
                          </p>
                          <p className="text-muted">{p.category}</p>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="space-y-1.5">
                            {p.variants.map((v) => {
                              const low = v.stock <= p.lowStockThreshold;
                              return (
                                <div
                                  key={v.id}
                                  className="flex flex-wrap items-center gap-2 text-xs tabular-nums"
                                >
                                  <span className="font-semibold text-forest min-w-[44px]">
                                    {v.weight}
                                  </span>
                                  <span className="text-muted min-w-[54px]">
                                    {formatBDT(v.price)}
                                  </span>
                                  <div className="inline-flex items-center rounded-sm border border-hairline bg-cream">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateVariantStock(p.id, v.id, v.stock - 1)
                                      }
                                      aria-label={`Decrease stock for ${p.name} ${v.weight}`}
                                      className="h-6 w-6 flex items-center justify-center hover:bg-linen"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span
                                      className={`px-2 font-semibold ${
                                        low ? "text-danger" : "text-forest"
                                      }`}
                                    >
                                      {v.stock}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateVariantStock(p.id, v.id, v.stock + 1)
                                      }
                                      aria-label={`Increase stock for ${p.name} ${v.weight}`}
                                      className="h-6 w-6 flex items-center justify-center hover:bg-linen"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>
                                  {low && (
                                    <span className="text-[11px] font-semibold text-jaggery">
                                      Low
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() => toggleProductVisibility(p.id)}
                            className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold ${
                              p.visible
                                ? "bg-success/15 text-success"
                                : "bg-linen text-muted"
                            }`}
                          >
                            {p.visible ? (
                              <Eye className="h-3.5 w-3.5" />
                            ) : (
                              <EyeOff className="h-3.5 w-3.5" />
                            )}
                            <span>{p.visible ? "Visible" : "Hidden"}</span>
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditProductForm(p)}
                              className="rounded-sm border border-hairline px-2.5 py-1 text-xs font-medium text-forest hover:border-forest"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(p.id)}
                              aria-label={`Delete ${p.name}`}
                              className="p-1.5 text-muted hover:text-danger"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 2: ORDERS */}
        {activeTab === "orders" && (
          <section className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-2xl text-forest">Orders</h1>
                <p className="text-xs text-muted mt-0.5">
                  Update fulfillment status — changes sync live with customer Order Tracking.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["All", ...ORDER_STATUSES].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setOrderStatusFilter(st)}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium border ${
                      orderStatusFilter === st
                        ? "bg-forest border-forest text-cream"
                        : "bg-soft-white border-hairline text-forest hover:border-forest"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-sm border border-hairline bg-soft-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-cream/70 text-xs text-muted">
                    <th className="py-3 px-4 font-semibold">Order ID</th>
                    <th className="py-3 px-4 font-semibold">Customer</th>
                    <th className="py-3 px-4 font-semibold">Items</th>
                    <th className="py-3 px-4 font-semibold">Payment</th>
                    <th className="py-3 px-4 font-semibold">Total</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {filteredOrders.map((o) => (
                    <React.Fragment key={o.id}>
                      <tr className="hover:bg-cream/40">
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedOrderId(
                                expandedOrderId === o.id ? null : o.id
                              )
                            }
                            className="font-semibold text-forest hover:text-jaggery tabular-nums underline decoration-hairline-strong"
                          >
                            {o.id}
                          </button>
                          <p className="text-[11px] text-muted tabular-nums">
                            {formatDate(o.createdAt)}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-xs">
                          <p className="font-semibold text-charcoal">
                            {o.customerName}
                          </p>
                          <p className="text-muted tabular-nums">
                            {o.phone} • {o.district}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-muted">
                          {o.items
                            .map((i) => `${i.productName} (${i.weight}) ×${i.quantity}`)
                            .join(", ")}
                        </td>
                        <td className="py-3.5 px-4 text-xs">
                          <span className="font-medium text-forest">
                            {o.paymentMethod}
                          </span>
                          <p className="text-[11px] text-muted">{o.paymentStatus}</p>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-forest tabular-nums">
                          {formatBDT(o.total)}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            aria-label={`Status for order ${o.id}`}
                            value={o.status}
                            onChange={(e) =>
                              updateOrderStatus(o.id, e.target.value as OrderStatus)
                            }
                            className="rounded-sm border border-hairline bg-cream px-2.5 py-1.5 text-xs font-semibold text-forest focus:border-jaggery focus:outline-none"
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                      {expandedOrderId === o.id && (
                        <tr className="bg-cream/60">
                          <td colSpan={6} className="px-4 py-4 text-xs space-y-1.5">
                            <p>
                              <strong className="text-forest">Full Address:</strong>{" "}
                              {o.address}, {o.district} ({o.deliveryZone})
                            </p>
                            {o.couponCode && (
                              <p>
                                <strong className="text-forest">Coupon:</strong>{" "}
                                {o.couponCode} (−{formatBDT(o.discount)})
                              </p>
                            )}
                            {o.notes && (
                              <p>
                                <strong className="text-forest">Note:</strong>{" "}
                                {o.notes}
                              </p>
                            )}
                            <Link
                              href={`/order-tracking?order=${o.id}`}
                              className="inline-block text-jaggery font-semibold underline pt-1"
                            >
                              Open Customer Tracking View →
                            </Link>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 3: CUSTOMERS */}
        {activeTab === "customers" && (
          <section className="mt-6 space-y-6">
            <div>
              <h1 className="font-serif text-2xl text-forest">
                Customers & Support Inquiries
              </h1>
              <p className="text-xs text-muted mt-0.5">
                Aggregated from storefront orders and contact form messages.
              </p>
            </div>

            <div className="overflow-x-auto rounded-sm border border-hairline bg-soft-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-cream/70 text-xs text-muted">
                    <th className="py-3 px-4 font-semibold">Customer</th>
                    <th className="py-3 px-4 font-semibold">Phone</th>
                    <th className="py-3 px-4 font-semibold">District</th>
                    <th className="py-3 px-4 font-semibold">Orders</th>
                    <th className="py-3 px-4 font-semibold">Total Spent</th>
                    <th className="py-3 px-4 font-semibold">Last Order</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {customers.map((c) => (
                    <tr key={c.phone} className="hover:bg-cream/40">
                      <td className="py-3 px-4 font-semibold text-forest">
                        {c.name}
                      </td>
                      <td className="py-3 px-4 text-xs text-muted tabular-nums">
                        {c.phone}
                      </td>
                      <td className="py-3 px-4 text-xs">{c.district}</td>
                      <td className="py-3 px-4 text-xs font-semibold tabular-nums">
                        {c.orderCount}
                      </td>
                      <td className="py-3 px-4 font-semibold text-forest tabular-nums">
                        {formatBDT(c.totalSpent)}
                      </td>
                      <td className="py-3 px-4 text-xs text-muted tabular-nums">
                        {formatDate(c.lastOrder)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {contactSubmissions.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-serif text-xl text-forest">
                  Contact Form Messages ({contactSubmissions.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {contactSubmissions.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-sm border border-hairline bg-soft-white p-4 text-xs space-y-1.5"
                    >
                      <div className="flex justify-between font-semibold text-forest">
                        <span>{m.name}</span>
                        <span className="tabular-nums text-muted">
                          {formatDate(m.createdAt)}
                        </span>
                      </div>
                      <p className="text-jaggery font-medium">{m.subject}</p>
                      <p className="text-charcoal leading-relaxed">{m.message}</p>
                      <p className="text-muted tabular-nums">
                        {m.phone} {m.email ? `• ${m.email}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 4: COUPONS */}
        {activeTab === "coupons" && (
          <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="font-serif text-2xl text-forest">
                Discount Codes
              </h1>
              <div className="space-y-3">
                {coupons.map((cpn) => (
                  <div
                    key={cpn.id}
                    className="rounded-sm border border-hairline bg-soft-white p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-serif text-lg font-bold text-forest tracking-wider">
                          {cpn.code}
                        </span>
                        <span
                          className={`rounded-sm px-2 py-0.5 text-[11px] font-semibold ${
                            cpn.active
                              ? "bg-success/15 text-success"
                              : "bg-linen text-muted"
                          }`}
                        >
                          {cpn.active ? "Active" : "Paused"}
                        </span>
                      </div>
                      <p className="text-xs text-muted mt-1">
                        {cpn.description} • Min order {formatBDT(cpn.minOrder)} •{" "}
                        <span className="tabular-nums">{cpn.uses} uses</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCoupon(cpn.id)}
                        className="rounded-sm border border-hairline px-3 py-1.5 text-xs font-medium text-forest hover:border-forest"
                      >
                        {cpn.active ? "Pause" : "Activate"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCoupon(cpn.id)}
                        aria-label={`Delete coupon ${cpn.code}`}
                        className="p-1.5 text-muted hover:text-danger"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleCreateCoupon}
              className="lg:col-span-5 rounded-sm border border-hairline bg-soft-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl text-forest">
                Create Discount Code
              </h2>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Code *
                </label>
                <input
                  type="text"
                  required
                  value={cCode}
                  onChange={(e) => setCCode(e.target.value)}
                  placeholder="e.g. PITHA15"
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm uppercase focus:border-jaggery focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Type
                  </label>
                  <select
                    value={cType}
                    onChange={(e) =>
                      setCType(e.target.value as "percent" | "fixed")
                    }
                    className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                  >
                    <option value="percent">Percent (%)</option>
                    <option value="fixed">Flat BDT (৳)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Value *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={cValue}
                    onChange={(e) => setCValue(e.target.value)}
                    className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm tabular-nums focus:border-jaggery focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Minimum Order (৳)
                </label>
                <input
                  type="number"
                  min={0}
                  value={cMinOrder}
                  onChange={(e) => setCMinOrder(e.target.value)}
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm tabular-nums focus:border-jaggery focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  placeholder="Short label for admin & promos"
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-sm bg-forest px-4 py-3 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
              >
                Create Coupon
              </button>
            </form>
          </section>
        )}

        {/* TAB 5: GOMBARD COLLECTIONS (MULTI-BRAND FUTURE EXPANSION) */}
        {activeTab === "collections" && (
          <section className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h1 className="font-serif text-2xl text-forest">
                  Gombard Product Lines
                </h1>
                <p className="text-xs text-muted mt-0.5">
                  Build once, grow without a redesign. Launch new Gombard food or lifestyle collections right alongside The Gur Story.
                </p>
              </div>
              <div className="space-y-3">
                {collections.map((col) => {
                  const prodCount = products.filter(
                    (p) => p.collectionId === col.id
                  ).length;
                  return (
                    <div
                      key={col.id}
                      className="rounded-sm border border-hairline bg-soft-white p-5 flex flex-wrap items-start justify-between gap-4"
                    >
                      <div className="max-w-md">
                        <div className="flex items-center gap-2.5">
                          <h2 className="font-serif text-lg font-bold text-forest">
                            {col.name}
                          </h2>
                          <span lang="bn" className="text-sm text-jaggery font-bengali">
                            {col.nameBn}
                          </span>
                          <span
                            className={`rounded-sm px-2 py-0.5 text-[11px] font-semibold ${
                              col.status === "active"
                                ? "bg-success/15 text-success"
                                : "bg-amber-soft text-forest"
                            }`}
                          >
                            {col.status}
                          </span>
                        </div>
                        <p className="text-xs text-muted mt-1.5 leading-relaxed">
                          {col.description}
                        </p>
                        <p className="text-xs font-semibold text-forest mt-2 tabular-nums">
                          {prodCount} {prodCount === 1 ? "product" : "products"} assigned
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCollectionStatus(col.id)}
                        className="rounded-sm border border-hairline px-3 py-1.5 text-xs font-medium text-forest hover:border-forest"
                      >
                        Set {col.status === "active" ? "Upcoming" : "Active"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleCreateCollection}
              className="lg:col-span-5 rounded-sm border border-hairline bg-soft-white p-6 space-y-4"
            >
              <h2 className="font-serif text-xl text-forest">
                Add New Gombard Line
              </h2>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Collection Name *
                </label>
                <input
                  type="text"
                  required
                  value={colName}
                  onChange={(e) => setColName(e.target.value)}
                  placeholder="e.g. The Honey Story"
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Bangla Name
                </label>
                <input
                  type="text"
                  value={colNameBn}
                  onChange={(e) => setColNameBn(e.target.value)}
                  placeholder="e.g. মধুর গল্প"
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm font-bengali focus:border-jaggery focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={colTagline}
                  onChange={(e) => setColTagline(e.target.value)}
                  placeholder="Wild • Raw • Single-Origin"
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={colDesc}
                  onChange={(e) => setColDesc(e.target.value)}
                  placeholder="Describe this Gombard line..."
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-sm bg-forest px-4 py-3 text-sm font-semibold text-cream hover:bg-forest-hover transition-colors"
              >
                Launch Collection
              </button>
            </form>
          </section>
        )}
      </div>

      {/* Add / Edit Product Slide-Over */}
      {showProductForm && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={editingProduct ? "Edit product" : "Add product"}
        >
          <div
            className="fixed inset-0 bg-charcoal/50"
            onClick={() => setShowProductForm(false)}
          />
          <form
            onSubmit={handleSaveProduct}
            className="relative z-10 flex h-full w-full max-w-lg flex-col bg-soft-white border-l border-hairline shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
              <h2 className="font-serif text-xl text-forest">
                {editingProduct ? `Edit ${editingProduct.name}` : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                aria-label="Close form"
                className="p-1.5 text-muted hover:text-forest"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="e.g. Dana Patali"
                    className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Bangla Name
                  </label>
                  <input
                    type="text"
                    value={pNameBn}
                    onChange={(e) => setPNameBn(e.target.value)}
                    placeholder="e.g. দানা পাটালি"
                    className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm font-bengali focus:border-jaggery focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Gombard Collection
                  </label>
                  <select
                    value={pCollectionId}
                    onChange={(e) => setPCollectionId(e.target.value)}
                    className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                  >
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-forest mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    placeholder="Patali Gur, Jhola Gur, Honey..."
                    className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={pShortDesc}
                  onChange={(e) => setPShortDesc(e.target.value)}
                  placeholder="Appetizing taste & texture notes"
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-forest mb-1">
                  Product Photo
                </label>
                <select
                  value={pImage}
                  onChange={(e) => setPImage(e.target.value)}
                  className="w-full rounded-sm border border-hairline bg-cream px-3 py-2.5 text-sm focus:border-jaggery focus:outline-none"
                >
                  {IMAGE_PRESETS.map((img) => (
                    <option key={img.value} value={img.value}>
                      {img.label} ({img.value})
                    </option>
                  ))}
                </select>
              </div>

              <div className="border-t border-hairline pt-4 space-y-3">
                <p className="text-xs font-semibold text-forest">
                  Pack Size Pricing & Stock
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-muted mb-1">
                      500g Price (৳)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={pPrice500}
                      onChange={(e) => setPPrice500(e.target.value)}
                      className="w-full rounded-sm border border-hairline bg-cream px-3 py-2 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-muted mb-1">
                      500g Stock
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={pStock500}
                      onChange={(e) => setPStock500(e.target.value)}
                      className="w-full rounded-sm border border-hairline bg-cream px-3 py-2 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-muted mb-1">
                      1kg Price (৳, 0 to omit)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={pPrice1000}
                      onChange={(e) => setPPrice1000(e.target.value)}
                      className="w-full rounded-sm border border-hairline bg-cream px-3 py-2 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-muted mb-1">
                      1kg Stock
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={pStock1000}
                      onChange={(e) => setPStock1000(e.target.value)}
                      className="w-full rounded-sm border border-hairline bg-cream px-3 py-2 text-sm tabular-nums"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-hairline bg-cream px-6 py-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowProductForm(false)}
                className="rounded-sm border border-hairline px-4 py-2.5 text-sm font-medium text-forest"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-sm bg-forest px-5 py-2.5 text-sm font-semibold text-cream hover:bg-forest-hover"
              >
                {editingProduct ? "Save Changes" : "Create Product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
