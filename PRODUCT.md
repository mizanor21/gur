# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary shoppers:** Bangladeshi households and food-conscious buyers (urban Dhaka and nationwide districts, predominantly mobile shoppers) looking for authentic, unadulterated winter date palm jaggery (*khejurer gur*) for winter pitha, payesh, tea, and everyday kitchen use—who worry about adulterated market gur and want verifiable origin, freshness, and effortless Cash on Delivery or local mobile-wallet checkout.
- **Store owner / operator (Gombard team):** Non-technical brand operator managing seasonal harvest batches, pack-size variants (500g / 1kg), inventory alerts, incoming orders, status updates, customers, and discount codes from a clean admin dashboard without editing code.

## Product Purpose

**The Gur Story (গুড়ের গল্প)** (`thegurstory.com`) is the inaugural seasonal product line under parent umbrella brand **Gombard**. The site serves as a warm, trustworthy, modern e-commerce storefront for small-batch date palm jaggery today, built on a multi-brand, multi-category catalog architecture so Gombard can launch future food and lifestyle lines without rebuilding the platform.

Success means visitors immediately understand the jaggery types, trust the harvest source and craft, pick a pack size, and place an order in seconds on mobile—while the Gombard team can manage products, inventory, orders, and coupons end-to-end.

## Positioning

Authentic, small-batch winter date palm jaggery rooted in traceable Bangladeshi winter-palm craft—combining honest sourcing transparency, bilingual Bangla + English storytelling, and effortless mobile-first commerce (COD + local payment readiness + WhatsApp support) inside a future-ready Gombard house-of-brands catalog.

## Operating Context

- **Seasonal harvest rhythm:** Date palm sap is tapped in cold winter mornings, boiled down in small batches into distinct forms: Patali Gur (solid palm jaggery discs/blocks), Jhola Gur (liquid amber syrup), and Gur Powder (fine granulated jaggery).
- **Local commerce reality:** Mobile-first buying, BDT (`৳`) pricing, Dhaka vs. outside-Dhaka delivery charges and ETAs, Cash on Delivery (COD) alongside local payment options (bKash / Nagad / card gateway readiness), and non-intrusive WhatsApp customer support.
- **Future expansion:** Catalog models `Brand / Collection` (starting with *The Gur Story*, extensible to future *Gombard* collections) and `Category` (`Patali Gur`, `Jhola Gur`, `Powder Gur`, plus future categories).

## Capabilities and Constraints

- **Customer-facing sitemap:**
  - Home (Hero → Shop by Type → Our Promise → The Story → Customer Notes & Reviews → Journal → Footer)
  - Shop All & Category/Collection filtering (Type, Weight, Price, Sort, Quick Add)
  - Product Detail Page (pack-size variants e.g. 500g / 1kg, quantity stepper, sticky mobile Add to Cart, taste/texture notes, ingredients, origin, storage, shelf life, shipping estimate, verified-style reviews)
  - Our Story / Sourcing
  - Journal / Recipes, Storage & Culture (with full readable articles)
  - Contact & FAQ (WhatsApp, phone, email, contact form, accordion FAQ)
  - Cart drawer / page & Mobile-first short Checkout (Name, Phone, Full address, Area/district, COD + local payment selector, coupon code)
  - Order Confirmation & Order Tracking by order ID / phone
  - Policies: Delivery, Returns & Refunds, Privacy, Terms
- **Store Admin Dashboard (`/admin`):**
  - KPI overview (Sales, Orders, Low stock alerts)
  - Products management (add, edit, hide/publish, variants/weight/price, stock & low-stock thresholds, collection/category assignment)
  - Orders management (track & update order status: Pending → Confirmed → Packed → Shipped → Delivered / Cancelled)
  - Customers view (derived from orders & directory)
  - Coupons & discount codes (create, toggle active, percent/flat discount, usage)
- **Bilingual content structure:** English + Bangla (`EN` / `বাংলা`) toggle and native Bengali typography across key UI and storytelling.
- **Local persistence:** Next.js App Router application with client/local persistence seeded with initial catalog, reviews, journal articles, orders, and coupons so both storefront purchases and admin edits work live in-app.
- **Honest claims constraint:** Only display verifiable claims; any unconfirmed owner details (exact harvest village/upazila, live WhatsApp phone number, sample reviews, payment gateway credentials) must be clearly marked as sample/placeholder ready for owner confirmation.

## Brand Commitments

- **Parent Brand:** GOMBARD (umbrella brand for future food & lifestyle products)
- **Flagship Collection:** THE GUR STORY / গুড়ের গল্প — *PURE • SEASONAL • ROOTED*
- **Domain:** `thegurstory.com`
- **Pinned Palette Direction (from brief):** Warm cream, Deep forest, Jaggery gold, Golden amber, Charcoal, Soft white. Avoid generic stock photos, loud gradients, and visual clutter.
- **Pinned Typography Direction (from brief):** Elegant serif-style display heading (or refined bold sans) paired with a clear, readable Bengali font (`গুড়ের গল্প`).
- **Brief Starter Pricing:** Patali Gur `৳ 450` (500g), Jhola Gur `৳ 380` (500g), Gur Powder `৳ 520` (500g), with multi-weight variants (500g / 1kg).

## Evidence on Hand

- **Brief-provided:** Brand hierarchy, palette roles, copy headlines ("A little sweetness, a story from the roots.", "খাঁটি খেজুরের গুড় — শীতের ঐতিহ্য, যত্নে সংগ্রহ করা।", "Know where your gur comes from. Taste the story in every spoon."), sitemap, starter prices, and admin dashboard structure.
- **To be generated now & labeled replaceable:** Bespoke editorial photography of Patali Gur, Jhola Gur, Gur Powder, winter date palm harvest scenes, and clean Gombard / The Gur Story packaging.
- **Pending owner confirmation (must not be misrepresented as verified fact):** Exact harvest district/cooperative name, final lab-test certifications, live WhatsApp/phone/email, real verified customer testimonials, and live SSLCommerz/bKash API keys.

## Product Principles

1. **Understand → Trust → Choose → Buy:** Every storefront journey moves calmly from product clarity to craft proof to one-tap purchase.
2. **Mobile-first conversion without pressure:** Fast, accessible controls, sticky Add to Cart on product pages, and a 4-field checkout with COD + local payments.
3. **Warm craft, zero visual noise:** Tactile winter-morning restraint—no loud gradients, gimmicky badges, or stock clutter.
4. **Built for The Gur Story, architected for Gombard:** Data models, filters, navigation, and admin tools support multiple product lines from day one.
5. **Honest provenance:** Real craft details and clearly marked owner-replaceable placeholders—never fabricated certifications or fake urgency.

## Accessibility & Inclusion

- High-contrast text (WCAG AA ≥ 4.5:1 body, ≥ 3:1 large text), accessible touch targets (≥ 44px on mobile), keyboard navigable drawers/dialogs/forms, semantic landmarks, and proper `lang="bn"` markup on Bengali text runs.
