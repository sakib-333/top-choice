import {
  Minus,
  Plus,
  ShoppingBag,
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
import AppBreadcrumb from "@/components/AppBreadcrumb";

const formatPrice = (price: number) => `TK: ${price.toLocaleString()}`;

const MyCartPage = () => {
  /*──1. Cart Hook & Navigation───────────────────────*/
  const navigate = useNavigate();
  const {
    cartItems,
    totalItems,
    isLoading,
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
    return <LoadingState />;
  }

  return (
    <div>
      {/*──5. Page Header───────────────────────*/}
      <div className="mb-5 flex flex-col gap-3 sm:mb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-primary sm:mb-2 sm:text-sm">
            <AppBreadcrumb
              items={[
                { label: "Home", path: ROUTES.HOME },
                { label: "User" },
                { label: "My Cart" },
              ]}
            />
          </div>

          <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Shopping Cart
          </h1>

          <p className="mt-1.5 text-xs text-muted-foreground sm:mt-2 sm:text-sm">
            Review your items and make any changes before checkout.
          </p>
        </div>

        {!isEmpty && (
          <Button
            type="button"
            variant="ghost"
            onClick={clearCart}
            disabled={isLoading}
            className="h-9 w-fit gap-1.5 px-2.5 text-xs text-muted-foreground hover:bg-destructive/5 hover:text-destructive sm:h-10 sm:gap-2 sm:px-3 sm:text-sm"
          >
            <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Clear Cart
          </Button>
        )}
      </div>

      {/*──6. Cart State Content───────────────────────*/}
      {isEmpty ? (
        <EmptyState />
      ) : (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-6">
          {/*──7. Cart Items───────────────────────*/}
          <div className="space-y-2.5 sm:space-y-3">
            <div className="mb-3 flex items-center justify-between sm:mb-4">
              <h2 className="text-sm font-semibold text-foreground">
                Cart Items
              </h2>

              <span className="text-xs text-muted-foreground sm:text-sm">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>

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
                  className="overflow-hidden rounded-xl border-border/60 bg-card shadow-none transition-shadow hover:shadow-sm"
                >
                  <CardContent className="p-3 sm:p-0">
                    <div className="sm:grid sm:grid-cols-[125px_minmax(0,1fr)] sm:gap-0">
                      {/*──7.1 Product Image───────────────────────*/}
                      <div className="flex gap-3 sm:block">
                        <div className="relative h-22 w-22 shrink-0 overflow-hidden rounded-lg bg-muted sm:m-3 sm:mr-0 sm:h-auto sm:w-auto sm:aspect-square">
                          {image ? (
                            <img
                              src={image}
                              alt={product?.name ?? "Cart product"}
                              className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                              <ShoppingBag className="h-6 w-6 sm:h-7 sm:w-7" />
                            </div>
                          )}

                          {isUnavailable && (
                            <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-[1px]">
                              <Badge
                                variant="destructive"
                                className="px-1.5 py-0.5 text-[9px] sm:text-xs"
                              >
                                Unavailable
                              </Badge>
                            </div>
                          )}
                        </div>

                        {/*──7.2 Mobile Product Details───────────────────────*/}
                        <div className="min-w-0 flex-1 sm:hidden">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-foreground">
                              {product?.name ?? "Product unavailable"}
                            </h3>

                            {!isUnavailable && (
                              <Badge
                                variant="secondary"
                                className="shrink-0 rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400"
                              >
                                In stock
                              </Badge>
                            )}
                          </div>

                          <p className="mt-1.5 text-sm font-semibold text-foreground">
                            {formatPrice(product?.price ?? 0)}
                          </p>

                          {!isUnavailable && (
                            <p className="mt-1 text-[10px] text-muted-foreground">
                              {stock} units available
                            </p>
                          )}

                          <p className="mt-1 hidden line-clamp-1 text-xs leading-5 text-muted-foreground min-[420px]:block">
                            {product?.description ??
                              "This product may have been removed from the catalog."}
                          </p>
                        </div>
                      </div>

                      {/*──7.3 Desktop Product Details───────────────────────*/}
                      <div className="hidden min-w-0 flex-col p-3 sm:flex sm:p-4">
                        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                          <div className="min-w-0 flex-1">
                            <div className="mb-1.5 flex flex-wrap items-center gap-2">
                              <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-foreground">
                                {product?.name ?? "Product unavailable"}
                              </h3>

                              {!isUnavailable && (
                                <Badge
                                  variant="secondary"
                                  className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400"
                                >
                                  In stock
                                </Badge>
                              )}
                            </div>

                            <p className="line-clamp-1 max-w-2xl text-sm leading-5 text-muted-foreground">
                              {product?.description ??
                                "This product may have been removed from the catalog."}
                            </p>

                            {!isUnavailable && (
                              <p className="mt-1.5 text-xs text-muted-foreground">
                                {stock} units available
                              </p>
                            )}
                          </div>

                          <div className="shrink-0 lg:min-w-30 lg:text-right">
                            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                              Price
                            </p>

                            <p className="mt-0.5 text-base font-semibold tracking-tight text-foreground">
                              {formatPrice(product?.price ?? 0)}
                            </p>

                            {quantity > 1 && (
                              <p className="mt-0.5 text-[11px] text-muted-foreground">
                                per item
                              </p>
                            )}
                          </div>
                        </div>

                        <Separator className="my-3" />

                        {/*──7.4 Desktop Item Actions───────────────────────*/}
                        <div className="flex items-end justify-between gap-3">
                          <div>
                            <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                              Quantity
                            </p>

                            <div className="flex items-center gap-2">
                              <div className="flex h-9 items-center rounded-lg border border-border bg-background p-0.5">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() =>
                                    handleDecreaseQuantity(item)
                                  }
                                  disabled={isLoading}
                                  className="h-7 w-7 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </Button>

                                <span className="min-w-9 px-1.5 text-center text-sm font-semibold tabular-nums text-foreground">
                                  {quantity}
                                </span>

                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() =>
                                    handleIncreaseQuantity(item)
                                  }
                                  disabled={isLoading || !canIncrease}
                                  className="h-7 w-7 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </Button>
                              </div>

                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  removeItemFromCart(item._id)
                                }
                                disabled={isLoading}
                                className="h-9 gap-2 px-2.5 text-muted-foreground hover:bg-destructive/5 hover:text-destructive"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Remove
                              </Button>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-[11px] font-medium text-muted-foreground">
                              Item Total
                            </p>

                            <p className="mt-0.5 text-lg font-semibold tracking-tight text-foreground">
                              {formatPrice(itemTotal)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/*──7.5 Mobile Item Actions───────────────────────*/}
                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/60 pt-3 sm:hidden">
                        <div className="flex items-center gap-1.5">
                          <div className="flex h-8 items-center rounded-md border border-border bg-background p-0.5">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                handleDecreaseQuantity(item)
                              }
                              disabled={isLoading}
                              className="h-6 w-6 rounded text-muted-foreground hover:bg-muted hover:text-foreground"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>

                            <span className="min-w-7 px-1 text-center text-xs font-semibold tabular-nums text-foreground">
                              {quantity}
                            </span>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                handleIncreaseQuantity(item)
                              }
                              disabled={isLoading || !canIncrease}
                              className="h-6 w-6 rounded text-muted-foreground hover:bg-muted hover:text-foreground"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              removeItemFromCart(item._id)
                            }
                            disabled={isLoading}
                            className="h-8 w-8 rounded-md text-muted-foreground hover:bg-destructive/5 hover:text-destructive"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>

                        <div className="min-w-0 text-right">
                          <p className="text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
                            Total
                          </p>

                          <p className="truncate text-sm font-semibold text-foreground">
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
          <div className="xl:sticky xl:top-24">
            <Card className="overflow-hidden rounded-xl border-border/60 bg-card shadow-sm">
              <CardHeader className="border-b border-border/60 px-4 py-4 sm:px-5 sm:py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold tracking-tight sm:text-lg">
                      Order Summary
                    </CardTitle>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Review your order details
                    </p>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary sm:h-10 sm:w-10">
                    <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 sm:p-5">
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Products
                    </span>

                    <span className="font-medium text-foreground">
                      {totalItems} {totalItems === 1 ? "item" : "items"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Subtotal
                    </span>

                    <span className="font-medium text-foreground">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-muted-foreground">
                      Delivery
                    </span>

                    <span className="text-xs font-medium text-muted-foreground">
                      Calculated at checkout
                    </span>
                  </div>
                </div>

                <Separator className="my-4 sm:my-5" />

                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Total
                    </p>

                    <p className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">
                      Excluding delivery
                    </p>
                  </div>

                  <p className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {formatPrice(subtotal)}
                  </p>
                </div>

                <div className="mt-5 space-y-2.5 sm:mt-6">
                  <Button
                    type="button"
                    className="h-10 w-full text-sm font-medium sm:h-11"
                    disabled
                  >
                    <ShoppingBag className="mr-1 h-4 w-4" />
                    Checkout Coming Soon
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="h-10 w-full text-sm font-medium sm:h-11"
                    onClick={handleContinueShopping}
                  >
                    Continue Shopping
                  </Button>
                </div>

                <div className="mt-4 rounded-lg bg-muted/60 px-3 py-2.5 sm:mt-5 sm:px-4 sm:py-3">
                  <p className="text-center text-[11px] leading-5 text-muted-foreground sm:text-xs">
                    Delivery fees and additional charges will be calculated
                    during checkout.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCartPage;