// convex/wishlist/queries.ts

import { v } from "convex/values";
import { query } from "../_generated/server";

/*──1. Get User Wishlist Items────────────────────────*/

export const getWishlistByUserId = query({
    args: {
        userId: v.id("users"),
    },

    handler: async (ctx, args) => {
        const wishlistItems = await ctx.db
            .query("wishlist")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .collect();

        return await Promise.all(
            wishlistItems.map(async (item) => {
                const product = await ctx.db.get(item.productId);

                return {
                    ...item,

                    product,
                };
            })
        );
    },
});

/*──2. Get Wishlist Item By ID────────────────────────*/

export const getWishlistItemById = query({
    args: {
        wishlistId: v.id("wishlist"),
    },

    handler: async (ctx, args) => {
        const wishlistItem = await ctx.db.get(args.wishlistId);

        if (!wishlistItem) {
            return null;
        }

        const product = await ctx.db.get(wishlistItem.productId);

        return {
            ...wishlistItem,

            product,
        };
    },
});
