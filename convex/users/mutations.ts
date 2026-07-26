// convex/users.ts

import { v } from "convex/values";
import { mutation } from "../_generated/server";

/*──1. Create User────────────────────────────*/

export const createUser = mutation({
    args: {
        firebaseUid: v.string(),

        firstName: v.string(),

        lastName: v.string(),

        email: v.string(),

        phone: v.string(),
        
        avatar: v.string(),
    },
    
    handler: async (ctx, args) => {
        const now = Date.now();
        
        return await ctx.db.insert("users", {
            ...args,
            userType: "general",
            createdAt: now,
            updatedAt: now,
        });
    },
});

/*──2. Update User────────────────────────────*/

export const updateUser = mutation({
    args: {
        userId: v.id("users"),

        name: v.optional(v.string()),

        email: v.optional(v.string()),

        phone: v.optional(v.string()),

        avatar: v.optional(v.string()),
    },

    handler: async (ctx, args) => {
        const { userId, ...updates } = args;

        await ctx.db.patch(userId, {
            ...updates,
            updatedAt: Date.now(),
        });

        return await ctx.db.get(userId);
    },
});