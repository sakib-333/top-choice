/*──1. Imports───────────────────────*/
import { Clock, CreditCard, PackageCheck, ShoppingBag } from "lucide-react";

import { cn } from "@/lib/utils";

import type { DummyOrder } from "../dummy-data/orders";
import { formatPrice } from "./orderHelpers";

/*──2. Types───────────────────────*/
type OrdersSummaryProps = {
  orders: DummyOrder[];
};

/*──3. Orders Summary Component───────────────────────*/
const OrdersSummary = ({ orders }: OrdersSummaryProps) => {
  const totalOrders = orders.length;
  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "delivered"
  ).length;
  const inProgressOrders = orders.filter((order) =>
    ["pending", "confirmed", "processing", "shipped"].includes(
      order.orderStatus
    )
  ).length;
  const totalSpent = orders
    .filter((order) => order.paymentStatus === "paid")
    .reduce((total, order) => total + order.totalAmount, 0);

  const summaryCards = [
    {
      label: "Total Orders",
      value: totalOrders,
      icon: ShoppingBag,
      className: "bg-primary/10 text-primary",
    },
    {
      label: "Delivered",
      value: deliveredOrders,
      icon: PackageCheck,
      className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "In Progress",
      value: inProgressOrders,
      icon: Clock,
      className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      label: "Total Spent",
      value: formatPrice(totalSpent),
      icon: CreditCard,
      className: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    },
  ];

  return (
    <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {summaryCards.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-xl border border-border/70 bg-card p-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase text-muted-foreground">
                  {item.label}
                </p>

                <p className="mt-1 text-xl font-bold tracking-tight text-foreground">
                  {item.value}
                </p>
              </div>

              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                  item.className
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrdersSummary;
