/*──1. Imports───────────────────────*/
import { CalendarDays, ShoppingBag } from "lucide-react";

import AppBreadcrumb from "@/components/AppBreadcrumb";
import { ROUTES } from "@/config/routes";

import { formatDate } from "./orderHelpers";

/*──2. Orders Header Component───────────────────────*/
const OrdersHeader = () => {
  return (
    <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-2">
          <AppBreadcrumb
            items={[
              { label: "Home", path: ROUTES.HOME },
              { label: "User" },
              { label: "My Orders" },
            ]}
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShoppingBag className="h-5 w-5" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              My Orders
            </h1>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Track your recent purchases, payment status, and delivery
              progress in one place.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground shadow-sm">
        <CalendarDays className="h-4 w-4 text-primary" />
        <span>{formatDate(Date.now())}</span>
      </div>
    </div>
  );
};

export default OrdersHeader;
