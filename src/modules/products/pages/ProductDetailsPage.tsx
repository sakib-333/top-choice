import * as InnerImageZoomModule from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";
import { type ComponentType, useState } from 'react';
import { Heart } from 'lucide-react';
import { useParams } from 'react-router-dom';

import useProducts from '@/modules/home/hooks/useProducts';

import AppBreadcrumb from '../components/AppBreadcrumb';
import BuyNowModal from '../components/BuyNowModal';
import { formatTime } from '../utils/formatTime';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Id } from '../../../../convex/_generated/dataModel';
import type { InnerImageZoomProps } from 'react-inner-image-zoom';
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";

type InnerImageZoomExports = {
  default?: unknown;
  InnerImageZoom?: unknown;
};

const resolveInnerImageZoom = (
  module: InnerImageZoomExports,
): ComponentType<InnerImageZoomProps> => {
  if (typeof module.default === 'function') {
    return module.default as ComponentType<InnerImageZoomProps>;
  }

  if (module.default && typeof module.default === 'object') {
    const nestedModule = module.default as InnerImageZoomExports;

    if (typeof nestedModule.default === 'function') {
      return nestedModule.default as ComponentType<InnerImageZoomProps>;
    }

    if (typeof nestedModule.InnerImageZoom === 'function') {
      return nestedModule.InnerImageZoom as ComponentType<InnerImageZoomProps>;
    }
  }

  return module.InnerImageZoom as ComponentType<InnerImageZoomProps>;
};

const InnerImageZoom = resolveInnerImageZoom(InnerImageZoomModule);

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { product, loading } = useProducts(productId as Id<"products"> | undefined);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isBuyNowOpen, setIsBuyNowOpen] = useState(false);
  const requireAuth = useRequireAuth();
  const { addItemToCart, isLoading } = useCart();
  const {
    toggleWishlistItem,
    isProductWishlisted,
    isLoading: isWishlistLoading,
  } = useWishlist();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="text-primary" />
      </div>
    )
  }

  if (!product) {
    return <div>Product not found.</div>;
  }

  const stock = Number(product.stock);
  const selectedProductImage = product.images[selectedImage] ?? product.images[0] ?? '';
  const categoryName = product.category?.name ?? "Uncategorized";
  const isWishlisted = isProductWishlisted(product._id);


  /*──1. Quantity Handler────────────────────────────────────*/
  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(stock, prev + 1));
  };

  const handleAddToCart = async (productId: Id<"products">) => {
    await requireAuth(async () => {
      try {
        await addItemToCart(productId, quantity);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Failed to add item to cart";
        toast.error(errorMessage);
        console.error("Add to cart error:", error);
      }
    });
  }

  const handleToggleWishlist = async (productId: Id<"products">) => {
    await requireAuth(async () => {
      try {
        await toggleWishlistItem(productId);
        toast.success(
          isWishlisted
            ? "Removed from wishlist"
            : "Added to wishlist"
        );
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Failed to update wishlist";
        toast.error(errorMessage);
        console.error("Wishlist toggle error:", error);
      }
    });
  };

  return (
    <div className="bg-background">
      <div className="mx-auto flex flex-col gap-6">

        {/*──2. Breadcrumb────────────────────────────────────*/}
        <AppBreadcrumb
          items={[
            { label: 'Home', path: '/' },
            { label: 'Products' },
            { label: categoryName },
            { label: product.name },
          ]}
        />

        {/*──3. Product Section────────────────────────────────*/}
        <div className="grid gap-6 xl:grid-cols-[1.65fr_0.85fr]">

          {/*──3.1 Product Information────────────────────────*/}
          <Card className="overflow-hidden border-border/60 bg-card shadow-sm">
            <CardContent className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:p-8">

              {/*──3.1.1 Product Gallery──────────────────────*/}
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-border/70 bg-muted/40">
                  <InnerImageZoom
                    src={selectedProductImage}
                    zoomSrc={selectedProductImage}
                    zoomType="hover"
                    zoomPreload
                    fullscreenOnMobile
                    hideHint
                    imgAttributes={{
                      className: "aspect-[4/3] w-full object-contain",
                      alt: product.name,
                    }}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      className={`h-16 w-16 overflow-hidden rounded-lg border transition-all ${selectedImage === index
                          ? "border-primary ring-2 ring-primary/20"
                          : "border-border/70 hover:border-primary/50"
                        }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/*──3.1.2 Product Details──────────────────────*/}
              <div className="flex flex-col justify-between">

                <div className="space-y-5">

                  {/*── Category──────────────────────────────*/}
                  <Badge className="w-fit">
                    {categoryName}
                  </Badge>

                  {/*── Product Name──────────────────────────*/}
                  <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {product.name}
                  </h1>

                  {/*── Quantity Selector─────────────────────*/}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-muted-foreground">
                      Quantity
                    </span>

                    <div className="flex items-center overflow-hidden rounded-md border">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={decreaseQuantity}
                        disabled={quantity === 1}
                        className="h-9 w-9 rounded-none"
                      >
                        −
                      </Button>

                      <div className="flex h-9 min-w-12 items-center justify-center border-x text-sm font-semibold">
                        {quantity}
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={increaseQuantity}
                        disabled={quantity === stock}
                        className="h-9 w-9 rounded-none"
                      >
                        +
                      </Button>
                    </div>

                    <span className="text-xs text-muted-foreground">
                      {stock} available
                    </span>
                  </div>

                  {/*── Price─────────────────────────────────*/}
                  <div className="rounded-2xl border border-border/60 bg-muted/20 p-4">
                    <p className="text-sm text-muted-foreground">
                      Starting from
                    </p>

                    <p className="mt-2 text-3xl font-semibold text-accent sm:text-4xl">
                      TK: {product.price}
                    </p>

                    <p
                      className={`mt-3 text-sm font-medium ${stock > 0
                        ? 'text-primary'
                        : 'text-destructive'
                        }`}
                    >
                      {stock > 0
                        ? `In Stock (${stock} available)`
                        : 'Out of Stock'}
                    </p>
                  </div>
                </div>

                {/*── Product Actions────────────────────────*/}
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <Button
                    type="button"
                    className="h-11"
                    onClick={() => setIsBuyNowOpen(true)}
                  >
                    Buy Now
                  </Button>

                  <Button
                    variant="secondary"
                    className="h-11"
                    onClick={() => handleAddToCart(product._id)}
                    disabled={isLoading || stock === 0}
                  >
                    {isLoading ? "Adding..." : "Add to Cart"}
                  </Button>

                  <Button
                    type="button"
                    variant={isWishlisted ? "secondary" : "outline"}
                    className="h-11"
                    onClick={() => handleToggleWishlist(product._id)}
                    disabled={isWishlistLoading}
                  >
                    <Heart
                      className={`h-4 w-4 ${isWishlisted
                          ? "fill-current text-primary"
                          : ""
                        }`}
                    />
                    {isWishlistLoading
                      ? isWishlisted
                        ? "Removing..."
                        : "Adding..."
                      : isWishlisted
                        ? "Wishlisted"
                        : "Wishlist"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/*──3.2 Purchase Information──────────────────────*/}
          <Card className="border-border/60 bg-card shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                Why shoppers choose this
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">

              {/*── Delivery────────────────────────────────*/}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-4">
                <h3 className="font-medium">
                  Delivery
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Standard delivery in 2–4 business days.
                </p>
              </div>

              {/*── Payment─────────────────────────────────*/}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-4">
                <h3 className="font-medium">
                  Payment
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Cash on delivery and card payment available.
                </p>
              </div>

              {/*── Return Policy───────────────────────────*/}
              <div className="rounded-xl border border-border/70 bg-muted/20 p-4">
                <h3 className="font-medium">
                  Return Policy
                </h3>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  7-day easy return if the product is unused.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/*──4. Product Description──────────────────────────*/}
        <Card className="border-border/60 bg-card shadow-sm">
          <CardContent className="p-4 sm:p-6">

            <h2 className="text-lg font-semibold">
              Product Details
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {product.description}
            </p>

            <Separator className="my-5" />

            {/*──4.1 Product Metadata────────────────────────*/}
            <div className="grid gap-4 md:grid-cols-3">

              <div className="rounded-2xl border border-border/60 bg-muted/20 p-4">
                <p className="text-sm text-muted-foreground">
                  Status
                </p>

                <p className="mt-1 font-semibold capitalize">
                  {product.status}
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-muted/20 p-4">
                <p className="text-sm text-muted-foreground">
                  Created At
                </p>

                <p className="mt-1 font-semibold">
                  {formatTime(product.createdAt)}
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-muted/20 p-4">
                <p className="text-sm text-muted-foreground">
                  Updated At
                </p>

                <p className="mt-1 font-semibold">
                  {formatTime(product.updatedAt)}
                </p>
              </div>

            </div>
          </CardContent>
        </Card>

      </div>

      {/*──5. Buy Now Modal───────────────────────────────*/}
      <BuyNowModal
        isOpen={isBuyNowOpen}
        onClose={() => setIsBuyNowOpen(false)}
        product={product}
        quantity={quantity}
      />
    </div>
  );
};

export default ProductDetailsPage;
