"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  INITIAL_COLLECTIONS,
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_SETTINGS,
} from "./seed-data";
import type {
  BrandCollection,
  CartItem,
  ContactSubmission,
  Coupon,
  DeliveryZone,
  Locale,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  Review,
  StoreSettings,
} from "./types";

const STORAGE_KEY = "gombard_gur_store_v1";

interface PersistedState {
  locale: Locale;
  collections: BrandCollection[];
  products: Product[];
  reviews: Review[];
  orders: Order[];
  coupons: Coupon[];
  cart: CartItem[];
  wishlist: string[];
  contactSubmissions: ContactSubmission[];
}

interface PlaceOrderInput {
  customerName: string;
  phone: string;
  address: string;
  district: string;
  deliveryZone: DeliveryZone;
  paymentMethod: PaymentMethod;
  couponCode?: string;
  notes?: string;
}

interface StoreContextValue extends PersistedState {
  hydrated: boolean;
  settings: StoreSettings;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  setLocale: (locale: Locale) => void;
  addToCart: (productId: string, variantId: string, quantity?: number) => void;
  updateCartQty: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  cartCount: number;
  cartSubtotal: number;
  evaluateCoupon: (code: string, subtotal: number) => { valid: boolean; discount: number; message: string; coupon?: Coupon };
  placeOrder: (input: PlaceOrderInput) => Order | null;
  submitContactForm: (data: Omit<ContactSubmission, "id" | "createdAt">) => void;
  addReview: (review: Omit<Review, "id" | "date" | "verifiedLabel" | "isSamplePreview">) => void;
  // Admin actions
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  toggleProductVisibility: (productId: string) => void;
  updateVariantStock: (productId: string, variantId: string, stock: number) => void;
  addCollection: (collection: BrandCollection) => void;
  toggleCollectionStatus: (collectionId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  createCoupon: (coupon: Omit<Coupon, "id" | "uses">) => void;
  toggleCoupon: (couponId: string) => void;
  deleteCoupon: (couponId: string) => void;
  resetDemoData: () => void;
}

const defaultState: PersistedState = {
  locale: "en",
  collections: INITIAL_COLLECTIONS,
  products: INITIAL_PRODUCTS,
  reviews: INITIAL_REVIEWS,
  orders: INITIAL_ORDERS,
  coupons: INITIAL_COUPONS,
  cart: [],
  wishlist: [],
  contactSubmissions: [],
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(defaultState);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          setState({
            locale: parsed.locale === "bn" ? "bn" : "en",
            collections: parsed.collections?.length
              ? parsed.collections
              : INITIAL_COLLECTIONS,
            products: parsed.products?.length
              ? parsed.products
              : INITIAL_PRODUCTS,
            reviews: parsed.reviews?.length ? parsed.reviews : INITIAL_REVIEWS,
            orders: parsed.orders?.length ? parsed.orders : INITIAL_ORDERS,
            coupons: parsed.coupons?.length ? parsed.coupons : INITIAL_COUPONS,
            cart: Array.isArray(parsed.cart) ? parsed.cart : [],
            wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
            contactSubmissions: Array.isArray(parsed.contactSubmissions)
              ? parsed.contactSubmissions
              : [],
          });
        }
      } catch {
        // Ignore corrupt storage and use defaults
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const setLocale = (locale: Locale) => {
    setState((prev) => ({ ...prev, locale }));
  };

  const addToCart = (productId: string, variantId: string, quantity = 1) => {
    const product = state.products.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.id === variantId);
    if (!product || !variant || variant.stock <= 0) {
      showToast("This pack size is currently out of stock.");
      return;
    }

    setState((prev) => {
      const existing = prev.cart.find(
        (c) => c.productId === productId && c.variantId === variantId
      );
      const nextCart = existing
        ? prev.cart.map((c) =>
            c.productId === productId && c.variantId === variantId
              ? { ...c, quantity: Math.min(variant.stock, c.quantity + quantity) }
              : c
          )
        : [...prev.cart, { productId, variantId, quantity: Math.min(variant.stock, quantity) }];
      return { ...prev, cart: nextCart };
    });

    showToast(
      state.locale === "bn"
        ? `${product.nameBn} (${variant.weight}) ব্যাগে যোগ হয়েছে`
        : `Added ${product.name} (${variant.weight}) to cart`
    );
    setCartOpen(true);
  };

  const updateCartQty = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    const product = state.products.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.id === variantId);
    const maxStock = variant?.stock ?? 99;

    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) =>
        c.productId === productId && c.variantId === variantId
          ? { ...c, quantity: Math.min(maxStock, quantity) }
          : c
      ),
    }));
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter(
        (c) => !(c.productId === productId && c.variantId === variantId)
      ),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const toggleWishlist = (productId: string) => {
    setState((prev) => {
      const exists = prev.wishlist.includes(productId);
      const next = exists
        ? prev.wishlist.filter((id) => id !== productId)
        : [...prev.wishlist, productId];
      return { ...prev, wishlist: next };
    });
  };

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const cartSubtotal = useMemo(() => {
    return state.cart.reduce((sum, item) => {
      const p = state.products.find((prod) => prod.id === item.productId);
      const v = p?.variants.find((variant) => variant.id === item.variantId);
      return sum + (v?.price ?? 0) * item.quantity;
    }, 0);
  }, [state.cart, state.products]);

  const evaluateCoupon = (code: string, subtotal: number) => {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      return { valid: false, discount: 0, message: "Enter a coupon code." };
    }
    const coupon = state.coupons.find((c) => c.code.toUpperCase() === clean);
    if (!coupon) {
      return { valid: false, discount: 0, message: "Coupon code not found." };
    }
    if (!coupon.active) {
      return { valid: false, discount: 0, message: "This coupon is currently inactive." };
    }
    if (subtotal < coupon.minOrder) {
      return {
        valid: false,
        discount: 0,
        message: `Minimum order of ৳ ${coupon.minOrder} required for ${coupon.code}.`,
      };
    }
    const discount =
      coupon.type === "percent"
        ? Math.round((subtotal * coupon.value) / 100)
        : Math.min(subtotal, coupon.value);
    return {
      valid: true,
      discount,
      message: `${coupon.code} applied (-৳ ${discount})`,
      coupon,
    };
  };

  const placeOrder = (input: PlaceOrderInput): Order | null => {
    if (!state.cart.length) return null;

    const orderItems = state.cart
      .map((c) => {
        const p = state.products.find((prod) => prod.id === c.productId);
        const v = p?.variants.find((variant) => variant.id === c.variantId);
        if (!p || !v) return null;
        return {
          productId: p.id,
          productName: p.name,
          variantId: v.id,
          weight: v.weight,
          unitPrice: v.price,
          quantity: c.quantity,
          image: p.image,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    if (!orderItems.length) return null;

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const deliveryFee =
      subtotal >= INITIAL_SETTINGS.freeDeliveryThreshold
        ? 0
        : INITIAL_SETTINGS.deliveryFees[input.deliveryZone];

    let discount = 0;
    let appliedCode: string | undefined;
    if (input.couponCode?.trim()) {
      const check = evaluateCoupon(input.couponCode, subtotal);
      if (check.valid && check.coupon) {
        discount = check.discount;
        appliedCode = check.coupon.code;
      }
    }

    const total = Math.max(0, subtotal + deliveryFee - discount);
    const nextNum = 26001 + state.orders.length;
    const newOrder: Order = {
      id: `TGS-${nextNum}`,
      createdAt: new Date().toISOString(),
      customerName: input.customerName.trim(),
      phone: input.phone.trim(),
      address: input.address.trim(),
      district: input.district.trim(),
      deliveryZone: input.deliveryZone,
      paymentMethod: input.paymentMethod,
      paymentStatus: input.paymentMethod === "COD" ? "COD Due" : "Pending",
      status: "Pending",
      items: orderItems,
      subtotal,
      deliveryFee,
      discount,
      couponCode: appliedCode,
      total,
      notes: input.notes?.trim() || undefined,
      isSeedData: false,
    };

    setState((prev) => {
      // Deduct inventory
      const updatedProducts = prev.products.map((p) => ({
        ...p,
        variants: p.variants.map((v) => {
          const ordered = orderItems.find(
            (oi) => oi.productId === p.id && oi.variantId === v.id
          );
          if (!ordered) return v;
          return { ...v, stock: Math.max(0, v.stock - ordered.quantity) };
        }),
      }));

      const updatedCoupons = appliedCode
        ? prev.coupons.map((c) =>
            c.code === appliedCode ? { ...c, uses: c.uses + 1 } : c
          )
        : prev.coupons;

      return {
        ...prev,
        products: updatedProducts,
        coupons: updatedCoupons,
        orders: [newOrder, ...prev.orders],
        cart: [],
      };
    });

    return newOrder;
  };

  const submitContactForm = (data: Omit<ContactSubmission, "id" | "createdAt">) => {
    const entry: ContactSubmission = {
      ...data,
      id: `MSG-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      contactSubmissions: [entry, ...prev.contactSubmissions],
    }));
    showToast("Message received. We will reply shortly.");
  };

  const addReview = (
    review: Omit<Review, "id" | "date" | "verifiedLabel" | "isSamplePreview">
  ) => {
    const entry: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      verifiedLabel: "Submitted customer note",
      isSamplePreview: false,
    };
    setState((prev) => ({
      ...prev,
      reviews: [entry, ...prev.reviews],
    }));
    showToast("Thank you for sharing your note.");
  };

  // Admin methods
  const addProduct = (product: Product) => {
    setState((prev) => ({ ...prev, products: [product, ...prev.products] }));
    showToast(`Added "${product.name}" to catalog`);
  };

  const updateProduct = (product: Product) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === product.id ? product : p)),
    }));
    showToast(`Saved changes to "${product.name}"`);
  };

  const deleteProduct = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
    showToast("Product removed from catalog");
  };

  const toggleProductVisibility = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, visible: !p.visible } : p
      ),
    }));
  };

  const updateVariantStock = (productId: string, variantId: string, stock: number) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId
          ? {
              ...p,
              variants: p.variants.map((v) =>
                v.id === variantId ? { ...v, stock: Math.max(0, stock) } : v
              ),
            }
          : p
      ),
    }));
  };

  const addCollection = (collection: BrandCollection) => {
    setState((prev) => ({
      ...prev,
      collections: [...prev.collections, collection],
    }));
    showToast(`Created Gombard collection "${collection.name}"`);
  };

  const toggleCollectionStatus = (collectionId: string) => {
    setState((prev) => ({
      ...prev,
      collections: prev.collections.map((c) =>
        c.id === collectionId
          ? { ...c, status: c.status === "active" ? "upcoming" : "active" }
          : c
      ),
    }));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              paymentStatus:
                status === "Delivered" ? "Paid" : o.paymentStatus,
            }
          : o
      ),
    }));
    showToast(`Order ${orderId} updated to ${status}`);
  };

  const createCoupon = (coupon: Omit<Coupon, "id" | "uses">) => {
    const newCoupon: Coupon = {
      ...coupon,
      code: coupon.code.trim().toUpperCase(),
      id: `cpn-${Date.now()}`,
      uses: 0,
    };
    setState((prev) => ({ ...prev, coupons: [newCoupon, ...prev.coupons] }));
    showToast(`Created coupon ${newCoupon.code}`);
  };

  const toggleCoupon = (couponId: string) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.map((c) =>
        c.id === couponId ? { ...c, active: !c.active } : c
      ),
    }));
  };

  const deleteCoupon = (couponId: string) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.filter((c) => c.id !== couponId),
    }));
    showToast("Coupon deleted");
  };

  const resetDemoData = () => {
    setState(defaultState);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast("Demo storefront & admin data reset");
  };

  return (
    <StoreContext.Provider
      value={{
        ...state,
        hydrated,
        settings: INITIAL_SETTINGS,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        toast,
        showToast,
        setLocale,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        cartCount,
        cartSubtotal,
        evaluateCoupon,
        placeOrder,
        submitContactForm,
        addReview,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductVisibility,
        updateVariantStock,
        addCollection,
        toggleCollectionStatus,
        updateOrderStatus,
        createCoupon,
        toggleCoupon,
        deleteCoupon,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
