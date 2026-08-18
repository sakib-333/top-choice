/*──1. Imports───────────────────────*/
import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import type { DummyOrder } from "../dummy-data/orders";
import {
  formatDate,
  formatLabel,
  formatPrice,
  getOrderQuantity,
  getOrderStatusClassName,
  getPaymentStatusClassName,
} from "./orderHelpers";

/*──2. Types───────────────────────*/
type OrdersTableProps = {
  orders: DummyOrder[];
};

/*──3. Orders Table Component───────────────────────*/
const OrdersTable = ({ orders }: OrdersTableProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm">
      <div className="border-b border-border/70 px-4 py-4 sm:px-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              Recent Orders
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Dummy order records based on the Convex order schema.
            </p>
          </div>

          <Badge variant="secondary" className="mt-2 w-fit rounded-md sm:mt-0">
            {orders.length} orders
          </Badge>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="min-w-57.5 px-4 py-3">Order</TableHead>
            <TableHead className="min-w-32.5 px-4 py-3">Date</TableHead>
            <TableHead className="min-w-30 px-4 py-3">Items</TableHead>
            <TableHead className="min-w-47.5 px-4 py-3">Payment</TableHead>
            <TableHead className="min-w-37.5 px-4 py-3">
              Order Status
            </TableHead>
            <TableHead className="min-w-47.5 px-4 py-3">Ship To</TableHead>
            <TableHead className="min-w-30 px-4 py-3 text-right">
              Total
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {orders.map((order) => {
            const itemCount = order.items.length;
            const quantity = getOrderQuantity(order);
            const itemPreview = order.items.map((item) => item.name).join(", ");

            return (
              <TableRow key={order.orderNumber}>
                <TableCell className="px-4 py-4">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">
                      {order.orderNumber}
                    </p>

                    <p className="mt-1 max-w-65 truncate text-xs text-muted-foreground">
                      {itemPreview}
                    </p>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-4 text-sm text-muted-foreground">
                  {formatDate(order.createdAt)}
                </TableCell>

                <TableCell className="px-4 py-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {quantity} {quantity === 1 ? "item" : "items"}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {itemCount} {itemCount === 1 ? "product" : "products"}
                    </p>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-4">
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium capitalize text-foreground">
                      {formatLabel(order.paymentMethod)}
                    </span>

                    <Badge
                      variant="secondary"
                      className={cn(
                        "w-fit rounded-md capitalize",
                        getPaymentStatusClassName(order.paymentStatus)
                      )}
                    >
                      {order.paymentStatus}
                    </Badge>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-4">
                  <Badge
                    variant="secondary"
                    className={cn(
                      "rounded-md capitalize",
                      getOrderStatusClassName(order.orderStatus)
                    )}
                  >
                    {order.orderStatus}
                  </Badge>
                </TableCell>

                <TableCell className="px-4 py-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {order.shippingAddress.fullName}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {order.shippingAddress.city}
                        {order.shippingAddress.postalCode
                          ? `, ${order.shippingAddress.postalCode}`
                          : ""}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="px-4 py-4 text-right">
                  <p className="font-semibold tabular-nums text-foreground">
                    {formatPrice(order.totalAmount)}
                  </p>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default OrdersTable;
