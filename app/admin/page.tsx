import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Store Admin Dashboard",
  description:
    "Manage Gombard & The Gur Story products, variants, inventory, orders, customers, and discount codes.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
