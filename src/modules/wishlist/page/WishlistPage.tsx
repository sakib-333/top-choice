
import { Heart, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AppBreadcrumb from "@/components/AppBreadcrumb";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/config/routes";
import { useWishlist } from "@/hooks/useWishlist";
import WishlistEmptyState from "../components/WishlistEmptyState";
import WishlistItemCard from "../components/WishlistItemCard";
import WishlistLoadingState from "../components/WishlistLoadingState";
import WishlistSummary from "../components/WishlistSummary";

const WishlistPage = () => {
  /*──1. Wishlist Hook & Navigation────────────────────*/
  const navigate = useNavigate();

  const {
    wishlistItems,
    wishlistCount,
    isLoading,
    isEmpty,
    removeItemFromWishlist,
    clearWishlist,
  } = useWishlist();

  /*──2. Handlers──────────────────────────────────────*/
  const handleContinueShopping = () => {
    navigate(ROUTES.HOME);
  };

  /*──3. Loading State─────────────────────────────────*/
  if (isLoading) {
    return <WishlistLoadingState />;
  }

  return (
    <div>
      {/*──4. Page Header───────────────────────────────*/}
      <div className="mb-5 flex flex-col gap-3 sm:mb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-primary sm:mb-2 sm:text-sm">
            <AppBreadcrumb
              items={[
                { label: "Home", path: ROUTES.HOME },
                { label: "User" },
                { label: "Wishlist" },
              ]}
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary sm:h-10 sm:w-10">
              <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-3xl">
              My Wishlist
            </h1>
          </div>

          <p className="mt-1.5 text-xs text-muted-foreground sm:mt-2 sm:text-sm">
            Keep your favorite products saved for quick access later.
          </p>
        </div>

        {!isEmpty && (
          <Button
            type="button"
            variant="ghost"
            onClick={clearWishlist}
            disabled={isLoading}
            className="h-9 w-fit gap-1.5 px-2.5 text-xs text-muted-foreground hover:bg-destructive/5 hover:text-destructive sm:h-10 sm:gap-2 sm:px-3 sm:text-sm"
          >
            <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Clear Wishlist
          </Button>
        )}
      </div>

      {/*──5. Wishlist State Content────────────────────*/}
      {isEmpty ? (
        <WishlistEmptyState onContinueShopping={handleContinueShopping} />
      ) : (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-6">
          {/*──6. Wishlist Items────────────────────────*/}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">
                Saved Products
              </h2>

              <span className="text-xs text-muted-foreground sm:text-sm">
                {wishlistCount} {wishlistCount === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {wishlistItems.map((item) => (
                <WishlistItemCard
                  key={item._id}
                  item={item}
                  isLoading={isLoading}
                  onRemove={removeItemFromWishlist}
                />
              ))}
            </div>
          </div>

          {/*──7. Wishlist Summary──────────────────────*/}
          <WishlistSummary
            wishlistCount={wishlistCount}
            onClearWishlist={clearWishlist}
            onContinueShopping={handleContinueShopping}
            isLoading={isLoading}
          />
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
