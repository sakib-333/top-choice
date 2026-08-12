import {
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ROUTES } from "@/config/routes";
import { useCart } from "@/hooks/useCart";
import LoadingState from "../components/LoadingState";
import EmptyState from "../components/EmptyState";

const formatPrice = (price: number) => `TK: ${price.toLocaleString()}`;

const MyCart = () => {
  /*──1. Cart Hook & Navigation───────────────────────*/
  const navigate = useNavigate();
  const {
    cartItems,
    totalItems,
    isLoading,
    isActionLoading,
    isEmpty,
    updateCartQuantity,
    removeItemFromCart,
    clearCart,
  } = useCart();

  /*──2. Computed Cart Values───────────────────────*/
  const subtotal = cartItems.reduce((total, item) => {
    if (!item.product) {
      return total;
    }

    return total + item.product.price * Number(item.quantity);
  }, 0);

  /*──3. Cart Handlers───────────────────────*/
  const handleDecreaseQuantity = async (item: (typeof cartItems)[number]) => {
    const currentQuantity = Number(item.quantity);

    if (currentQuantity <= 1) {
      await removeItemFromCart(item._id);
      return;
    }

    await updateCartQuantity(item._id, currentQuantity - 1);
  };

  const handleIncreaseQuantity = async (item: (typeof cartItems)[number]) => {
    if (!item.product) {
      return;
    }

    const currentQuantity = Number(item.quantity);
    const stock = Number(item.product.stock);

    await updateCartQuantity(item._id, Math.min(currentQuantity + 1, stock));
  };

  const handleContinueShopping = () => {
    navigate(ROUTES.HOME);
  };

  /*──4. Loading State───────────────────────*/
  if (isLoading) {
    return (
      <LoadingState />
    );
  }

  return (
    <div className="bg-background">
      <div className="mx-auto flex w-full flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        {/*──5. Page Header───────────────────────*/}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
              <ShoppingCart className="h-4 w-4" />
              My Cart
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Shopping Cart
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Review your selected products before checkout.
            </p>
          </div>

          {!isEmpty && (
            <Button
              type="button"
              variant="outline"
              onClick={clearCart}
              disabled={isActionLoading}
              className="w-full sm:w-auto"
            >
              <Trash2 className="h-4 w-4" />
              Clear Cart
            </Button>
          )}
        </div>

        {/*──6. Cart State Content───────────────────────*/}
        {isEmpty ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
            {/*──7. Cart Items───────────────────────*/}
            <div className="space-y-4">
              {cartItems.map((item) => {
                const product = item.product;
                const quantity = Number(item.quantity);
                const stock = product ? Number(product.stock) : 0;
                const image = product?.images[0];
                const itemTotal = product ? product.price * quantity : 0;
                const isUnavailable = !product || product.status !== "active";
                const canIncrease =
                  Boolean(product) && quantity < stock && !isUnavailable;

                return (
                  <Card
                    key={item._id}
                    className="overflow-hidden border-border/70 bg-card shadow-sm"
                  >
                    <CardContent className="grid gap-4 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:p-5">
                      {/*──7.1 Product Image───────────────────────*/}
                      <div className="aspect-square overflow-hidden rounded-lg border border-border/70 bg-muted">
                        {image ? (
                          <img
                            src={image}
                            alt={product?.name ?? "Cart product"}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                            <ShoppingBag className="h-8 w-8" />
                          </div>
                        )}
                      </div>

                      {/*──7.2 Product Details───────────────────────*/}
                      <div className="flex min-w-0 flex-col gap-4">
                        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="line-clamp-1 text-base font-semibold text-foreground">
                                {product?.name ?? "Product unavailable"}
                              </h2>

                              <Badge
                                variant={isUnavailable ? "destructive" : "secondary"}
                                className="capitalize"
                              >
                                {isUnavailable
                                  ? "Unavailable"
                                  : `${stock} in stock`}
                              </Badge>
                            </div>

                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                              {product?.description ??
                                "This product may have been removed from the catalog."}
                            </p>
                          </div>

                          <div className="shrink-0 text-left md:text-right">
                            <p className="text-sm text-muted-foreground">
                              Unit Price
                            </p>

                            <p className="mt-1 font-semibold text-accent">
                              {formatPrice(product?.price ?? 0)}
                            </p>
                          </div>
                        </div>

                        <Separator />

                        {/*──7.3 Item Actions───────────────────────*/}
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center overflow-hidden rounded-md border border-border bg-background">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDecreaseQuantity(item)}
                                disabled={isActionLoading}
                                className="h-9 w-9 rounded-none"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-4 w-4" />
                              </Button>

                              <div className="flex h-9 min-w-12 items-center justify-center border-x border-border px-3 text-sm font-semibold">
                                {quantity}
                              </div>

                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => handleIncreaseQuantity(item)}
                                disabled={isActionLoading || !canIncrease}
                                className="h-9 w-9 rounded-none"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItemFromCart(item._id)}
                              disabled={isActionLoading}
                              className="h-9 w-9 text-destructive hover:text-destructive"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="text-left sm:text-right">
                            <p className="text-xs text-muted-foreground">
                              Item Total
                            </p>

                            <p className="text-lg font-semibold text-foreground">
                              {formatPrice(itemTotal)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/*──8. Order Summary───────────────────────*/}
            <Card className="h-fit border-border/70 bg-card shadow-sm lg:sticky lg:top-24">
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Total Items</span>
                    <span className="font-medium text-foreground">
                      {totalItems}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium text-foreground">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="font-medium text-primary">
                      Calculated later
                    </span>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-xl font-semibold text-accent">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <Button type="button" className="h-11 w-full" disabled>
                  <ShoppingBag className="h-4 w-4" />
                  Checkout Coming Soon
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="h-11 w-full"
                  onClick={handleContinueShopping}
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCart;
