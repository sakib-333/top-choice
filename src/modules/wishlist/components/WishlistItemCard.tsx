import { Eye, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";

type WishlistItem = Doc<"wishlist"> & {
  product: Doc<"products"> | null;
};

type WishlistItemCardProps = {
  item: WishlistItem;
  isLoading: boolean;
  onRemove: (wishlistId: Id<"wishlist">) => Promise<unknown>;
};

const formatPrice = (price: number) => `TK: ${price.toLocaleString()}`;

const WishlistItemCard = ({
  item,
  isLoading,
  onRemove,
}: WishlistItemCardProps) => {
  /*──1. Product Values───────────────────────────────*/
  const product = item.product;
  const image = product?.images[0];
  const stock = Number(product?.stock ?? 0);
  const isUnavailable = !product || product.status !== "active";
  const isOutOfStock = Boolean(product) && stock <= 0;
  const productPath = product ? `/products/${product._id}` : undefined;

  return (
    <Card className="overflow-hidden rounded-xl border-border/60 bg-card shadow-none transition-shadow hover:shadow-sm">
      <CardContent className="p-3 sm:p-4">
        {/*──2. Product Content─────────────────────────*/}
        <div className="flex gap-3">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-28">
            {image ? (
              <img
                src={image}
                alt={product?.name ?? "Wishlist product"}
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <ShoppingBag className="h-7 w-7" />
              </div>
            )}

            <div className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/90 text-primary shadow-sm backdrop-blur">
              <Heart className="h-3.5 w-3.5 fill-current" />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-foreground sm:text-base">
                  {product?.name ?? "Product unavailable"}
                </h3>

                <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                  {product?.description ??
                    "This product may have been removed from the catalog."}
                </p>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onRemove(item._id)}
                disabled={isLoading}
                className="shrink-0 text-muted-foreground hover:bg-destructive/5 hover:text-destructive"
                aria-label="Remove item from wishlist"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {isUnavailable ? (
                <Badge variant="destructive" className="rounded-md">
                  Unavailable
                </Badge>
              ) : isOutOfStock ? (
                <Badge
                  variant="secondary"
                  className="rounded-md bg-amber-500/10 text-amber-700 hover:bg-amber-500/10 dark:text-amber-400"
                >
                  Out of stock
                </Badge>
              ) : (
                <Badge
                  variant="secondary"
                  className="rounded-md bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400"
                >
                  In stock
                </Badge>
              )}

              {!isUnavailable && (
                <span className="text-xs text-muted-foreground">
                  {stock} units available
                </span>
              )}
            </div>
          </div>
        </div>

        <Separator className="my-3" />

        {/*──3. Product Actions─────────────────────────*/}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase text-muted-foreground">
              Price
            </p>

            <p className="mt-0.5 text-base font-semibold tracking-tight text-foreground">
              {formatPrice(product?.price ?? 0)}
            </p>
          </div>

          {productPath ? (
            <Link
              to={productPath}
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "gap-1.5",
              })}
            >
              <Eye className="h-3.5 w-3.5" />
              View Details
            </Link>
          ) : (
            <Button type="button" variant="outline" size="sm" disabled>
              <Eye className="h-3.5 w-3.5" />
              View Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default WishlistItemCard;
