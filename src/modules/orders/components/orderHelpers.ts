/*──1. Imports───────────────────────*/
import type { DummyOrder } from "../dummy-data/orders";

/*──2. Format Helpers───────────────────────*/
export const formatPrice = (price: number) => `TK: ${price.toLocaleString()}`;

export const formatDate = (timestamp: number) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(timestamp);

export const formatLabel = (value: string) => value.replaceAll("_", " ");

/*──3. Order Helpers───────────────────────*/
export const getOrderQuantity = (order: DummyOrder) =>
  order.items.reduce((total, item) => total + item.quantity, 0);

export const getOrderStatusClassName = (status: DummyOrder["orderStatus"]) => {
  const statusClassNames: Record<DummyOrder["orderStatus"], string> = {
    pending:
      "bg-amber-500/10 text-amber-700 hover:bg-amber-500/10 dark:text-amber-400",
    confirmed:
      "bg-sky-500/10 text-sky-700 hover:bg-sky-500/10 dark:text-sky-400",
    processing:
      "bg-indigo-500/10 text-indigo-700 hover:bg-indigo-500/10 dark:text-indigo-400",
    shipped:
      "bg-blue-500/10 text-blue-700 hover:bg-blue-500/10 dark:text-blue-400",
    delivered:
      "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400",
    cancelled:
      "bg-destructive/10 text-destructive hover:bg-destructive/10",
  };

  return statusClassNames[status];
};

export const getPaymentStatusClassName = (
  status: DummyOrder["paymentStatus"]
) => {
  const statusClassNames: Record<DummyOrder["paymentStatus"], string> = {
    pending:
      "bg-amber-500/10 text-amber-700 hover:bg-amber-500/10 dark:text-amber-400",
    paid:
      "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400",
    failed: "bg-destructive/10 text-destructive hover:bg-destructive/10",
    refunded:
      "bg-violet-500/10 text-violet-700 hover:bg-violet-500/10 dark:text-violet-400",
  };

  return statusClassNames[status];
};
