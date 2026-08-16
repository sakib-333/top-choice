import { Heart, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type WishlistEmptyStateProps = {
  onContinueShopping: () => void;
};

const WishlistEmptyState = ({
  onContinueShopping,
}: WishlistEmptyStateProps) => {
  return (
    <Card className="border-border/70 bg-card shadow-sm">
      <CardContent className="flex min-h-80 flex-col items-center justify-center px-6 py-12 text-center">
        {/*──1. Empty State Icon────────────────────────*/}
        <div className="relative">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Heart className="h-8 w-8" />
          </div>

          <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-4 border-card bg-muted text-muted-foreground">
            <ShoppingBag className="h-3.5 w-3.5" />
          </div>
        </div>

        {/*──2. Empty State Content─────────────────────*/}
        <h2 className="mt-5 text-xl font-semibold text-foreground">
          Your wishlist is empty
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          Save products you love and they will appear here for faster shopping
          later.
        </p>

        {/*──3. Empty State Action──────────────────────*/}
        <Button
          type="button"
          onClick={onContinueShopping}
          className="mt-6 h-10 gap-2 px-4 text-sm font-medium"
        >
          <ShoppingBag className="h-4 w-4" />
          Continue Shopping
        </Button>
      </CardContent>
    </Card>
  );
};

export default WishlistEmptyState;
