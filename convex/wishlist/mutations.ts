// convex/wishlist/mutations.ts

import { mutation } from "../_generated/server";
import { v } from "convex/values";

/*──1. Add To Wishlist────────────────────────────────*/

export const addToWishlist = mutation({
    args: {
        userId: v.id("users"),

        productId: v.id("products"),
    },

    handler: async (ctx, args) => {
        const { userId, productId } = args;

        // Return the existing wishlist item to keep duplicate saves idempotent.
        const existingWishlistItem = await ctx.db
            .query("wishlist")
            .withIndex("by_userId_productId", (q) =>
                q.eq("userId", userId).eq("productId", productId)
            )
            .first();

        if (existingWishlistItem) {
            return existingWishlistItem;
        }

        const now = Date.now();

        const wishlistId = await ctx.db.insert("wishlist", {
            userId,

            productId,

            createdAt: now,

            updatedAt: now,
        });

        return await ctx.db.get(wishlistId);
    },
});

/*──2. Remove From Wishlist───────────────────────────*/

export const removeFromWishlist = mutation({
    args: {
        wishlistId: v.id("wishlist"),
    },

    handler: async (ctx, args) => {
        await ctx.db.delete(args.wishlistId);

        return {
            success: true,
        };
    },
});

/*──3. Clear Wishlist─────────────────────────────────*/

export const clearWishlist = mutation({
    args: {
        userId: v.id("users"),
    },

    handler: async (ctx, args) => {
        const wishlistItems = await ctx.db
            .query("wishlist")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .collect();

        for (const item of wishlistItems) {
            await ctx.db.delete(item._id);
        }

        return {
            success: true,
            deletedCount: wishlistItems.length,
        };
    },
});

/*──4. Toggle Wishlist Item───────────────────────────*/

export const toggleWishlistItem = mutation({
    args: {
        userId: v.id("users"),

        productId: v.id("products"),
    },

    handler: async (ctx, args) => {
        const { userId, productId } = args;

        const existingWishlistItem = await ctx.db
            .query("wishlist")
            .withIndex("by_userId_productId", (q) =>
                q.eq("userId", userId).eq("productId", productId)
            )
            .first();

        if (existingWishlistItem) {
            await ctx.db.delete(existingWishlistItem._id);

            return {
                success: true,
                action: "removed",
                item: existingWishlistItem,
            };
        }

        const now = Date.now();

        const wishlistId = await ctx.db.insert("wishlist", {
            userId,

            productId,

            createdAt: now,

            updatedAt: now,
        });

        return {
            success: true,
            action: "added",
            item: await ctx.db.get(wishlistId),
        };
    },
});
