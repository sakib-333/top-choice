// convex/carts/mutations.ts

import { mutation } from "../_generated/server";
import { v } from "convex/values";

/*──1. Add To Cart / Update Cart Quantity──────────────────────────*/

export const addToCart = mutation({
    args: {
        userId: v.id("users"),

        productId: v.id("products"),

        quantity: v.int64(),
    },

    handler: async (ctx, args) => {
        const { userId, productId, quantity } = args;

        // Check if item already exists in user's cart
        const existingCartItem = await ctx.db
            .query("carts")
            .withIndex("by_userId_productId", (q) =>
                q.eq("userId", userId).eq("productId", productId)
            )
            .first();

        const now = Date.now();

        if (existingCartItem) {
            // Update quantity of existing item
            const newQuantity = existingCartItem.quantity + quantity;

            await ctx.db.patch(existingCartItem._id, {
                quantity: newQuantity,

                updatedAt: now,
            });

            return await ctx.db.get(existingCartItem._id);
        } else {
            // Insert new cart item
            const cartId = await ctx.db.insert("carts", {
                userId,

                productId,

                quantity,

                createdAt: now,

                updatedAt: now,
            });

            return await ctx.db.get(cartId);
        }
    },
});

/*──2. Update Cart Item Quantity──────────────────*/

export const updateCartQuantity = mutation({
    args: {
        cartId: v.id("carts"),

        quantity: v.int64(),
    },

    handler: async (ctx, args) => {
        const { cartId, quantity } = args;

        await ctx.db.patch(cartId, {
            quantity,

            updatedAt: Date.now(),
        });

        return await ctx.db.get(cartId);
    },
});

/*──3. Remove From Cart───────────────────────────*/

export const removeFromCart = mutation({
    args: {
        cartId: v.id("carts"),
    },

    handler: async (ctx, args) => {
        await ctx.db.delete(args.cartId);

        return {
            success: true,
        };
    },
});

/*──4. Clear Cart─────────────────────────────────*/

export const clearCart = mutation({
    args: {
        userId: v.id("users"),
    },

    handler: async (ctx, args) => {
        const cartItems = await ctx.db
            .query("carts")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .collect();

        for (const item of cartItems) {
            await ctx.db.delete(item._id);
        }

        return {
            success: true,
            deletedCount: cartItems.length,
        };
    },
});
