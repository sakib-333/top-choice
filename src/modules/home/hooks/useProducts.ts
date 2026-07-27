import { useQuery } from "convex/react";

import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";

export type ProductWithCategory = Doc<"products"> & {
    category: Doc<"categories"> | null;
};

type UseProductsResult = {
    products: ProductWithCategory[];
    product: ProductWithCategory | null;
    loading: boolean;
};

const useProducts = (productId?: Id<"products">): UseProductsResult => {
    const products = useQuery(api.products.queries.getProducts);
    const product = useQuery(
        api.products.queries.getProductById,
        productId ? { productId } : "skip",
    );

    return {
        products: products ?? [],
        product: product ?? null,
        loading: products === undefined || (productId !== undefined && product === undefined),
    };
};

export default useProducts;
