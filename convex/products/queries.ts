import { v } from "convex/values";
import { query } from "../_generated/server";

/*──1. Get All Products────────────────────────────*/

export const getProducts = query({
    args: {},

    handler: async (ctx) => {
        const products = await ctx.db.query("products").collect();

        return await Promise.all(
            products.map(async (product) => {
                const category = await ctx.db.get(product.categoryId);

                return {
                    ...product,
                    category,
                };
            })
        );
    },
});

/*──2. Get Product By ID──────────────────────────*/

export const getProductById = query({
    args: {
        productId: v.id("products"),
    },

    handler: async (ctx, args) => {
        const product = await ctx.db.get(args.productId);

        if (!product) {
            return null;
        }

        const category = await ctx.db.get(product.categoryId);

        return {
            ...product,
            category,
        };
    },
});
