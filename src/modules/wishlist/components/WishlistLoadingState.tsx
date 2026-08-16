import { Spinner } from "@/components/ui/spinner";

const WishlistLoadingState = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
      {/*──1. Loading Indicator─────────────────────────*/}
      <Spinner className="text-primary" />

      <p className="text-sm text-muted-foreground">
        Loading your wishlist...
      </p>
    </div>
  );
};

export default WishlistLoadingState;
