import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type WishlistSummaryProps = {
  wishlistCount: number;
  isLoading: boolean;
  onClearWishlist: () => Promise<unknown>;
  onContinueShopping: () => void;
};

const WishlistSummary = ({
  wishlistCount,
  isLoading,
  onClearWishlist,
  onContinueShopping,
}: WishlistSummaryProps) => {
  return (
    <div className="xl:sticky xl:top-24">
      <Card className="overflow-hidden rounded-xl border-border/60 bg-card shadow-sm">
        <CardHeader className="border-b border-border/60 px-4 py-4 sm:px-5 sm:py-5">
          {/*──1. Summary Header────────────────────────*/}
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold tracking-tight sm:text-lg">
                Wishlist Summary
              </CardTitle>

              <p className="mt-1 text-xs text-muted-foreground">
                Your saved shopping shortlist
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary sm:h-10 sm:w-10">
              <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-5">
          {/*──2. Summary Details───────────────────────*/}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-muted-foreground">Saved products</span>

              <span className="font-medium text-foreground">
                {wishlistCount} {wishlistCount === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-muted-foreground">Status</span>

              <span className="font-medium text-primary">Ready to review</span>
            </div>
          </div>

          <Separator className="my-4 sm:my-5" />

          {/*──3. Summary Actions───────────────────────*/}
          <div className="space-y-2.5">
            <Button
              type="button"
              className="h-10 w-full gap-2 text-sm font-medium sm:h-11"
              onClick={onContinueShopping}
            >
              <ShoppingBag className="h-4 w-4" />
              Continue Shopping
            </Button>

            <Button
              type="button"
              variant="outline"
              className="h-10 w-full gap-2 text-sm font-medium text-muted-foreground hover:bg-destructive/5 hover:text-destructive sm:h-11"
              onClick={onClearWishlist}
              disabled={isLoading}
            >
              <Trash2 className="h-4 w-4" />
              Clear Wishlist
            </Button>
          </div>

          {/*──4. Summary Note──────────────────────────*/}
          <div className="mt-4 rounded-lg bg-muted/60 px-3 py-2.5 sm:mt-5 sm:px-4 sm:py-3">
            <p className="text-center text-[11px] leading-5 text-muted-foreground sm:text-xs">
              Product availability and prices may change before checkout.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WishlistSummary;
