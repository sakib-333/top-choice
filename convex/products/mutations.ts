// convex/products/mutations.ts

import { mutation } from "../_generated/server";
import { v } from "convex/values";

/*──1. Create Product────────────────────────────*/

export const createProduct = mutation({
    args: {
        name: v.string(),

        description: v.string(),

        price: v.float64(),

        stock: v.int64(),

        categoryId: v.id("categories"),

        images: v.array(v.string()),

        status: v.union(
            v.literal("active"),
            v.literal("inactive")
        ),
    },

    handler: async (ctx, args) => {
        const now = Date.now();

        return await ctx.db.insert("products", {
            ...args,

            createdAt: now,

            updatedAt: now,
        });
    },
});

/*──2. Update Product────────────────────────────*/

export const updateProduct = mutation({
    args: {
        productId: v.id("products"),

        name: v.optional(v.string()),

        description: v.optional(v.string()),

        price: v.optional(v.float64()),

        stock: v.optional(v.int64()),

        categoryId: v.optional(v.id("categories")),

        images: v.optional(v.array(v.string())),

        status: v.optional(
            v.union(
                v.literal("active"),
                v.literal("inactive")
            )
        ),
    },

    handler: async (ctx, args) => {
        const { productId, ...updates } = args;

        await ctx.db.patch(productId, {
            ...updates,

            updatedAt: Date.now(),
        });

        return await ctx.db.get(productId);
    },
});

/*──3. Delete Product────────────────────────────*/

export const deleteProduct = mutation({
    args: {
        productId: v.id("products"),
    },

    handler: async (ctx, args) => {
        await ctx.db.delete(args.productId);

        return {
            success: true,
        };
    },
});