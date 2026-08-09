// convex/carts/queries.ts

import { v } from "convex/values";
import { query } from "../_generated/server";

/*──1. Get User Cart Items────────────────────────*/

export const getCartByUserId = query({
    args: {
        userId: v.id("users"),
    },

    handler: async (ctx, args) => {
        const cartItems = await ctx.db
            .query("carts")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .collect();

        return await Promise.all(
            cartItems.map(async (item) => {
                const product = await ctx.db.get(item.productId);

                return {
                    ...item,

                    product,
                };
            })
        );
    },
});

/*──2. Get Cart Item By ID────────────────────────*/

export const getCartItemById = query({
    args: {
        cartId: v.id("carts"),
    },

    handler: async (ctx, args) => {
        const cartItem = await ctx.db.get(args.cartId);

        if (!cartItem) {
            return null;
        }

        const product = await ctx.db.get(cartItem.productId);

        return {
            ...cartItem,

            product,
        };
    },
});
