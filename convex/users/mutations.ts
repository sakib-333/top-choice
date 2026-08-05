import { v } from "convex/values";
import { mutation } from "../_generated/server";

/*──1. Ensure User Exists────────────────────────────*/
export const ensureUser = mutation({
    args: {
        firebaseUid: v.string(),

        firstName: v.string(),
        lastName: v.string(),

        email: v.string(),
        phone: v.optional(v.string()),
        avatar: v.string(),
    },

    handler: async (ctx, args) => {
        const existingUser = await ctx.db
            .query("users")
            .withIndex("by_firebaseUid", (q) =>
                q.eq("firebaseUid", args.firebaseUid),
            )
            .unique();

        const now = Date.now();

        // User already exists
        if (existingUser) {
            return existingUser;
        }

        // User does not exist, so create them
        const userId = await ctx.db.insert("users", {
            firebaseUid: args.firebaseUid,

            firstName: args.firstName,
            lastName: args.lastName,

            email: args.email,
            phone: args.phone,
            avatar: args.avatar,

            userType: "general",

            createdAt: now,
            updatedAt: now,
        });

        return await ctx.db.get(userId);
    },
});

/*──2. Update User────────────────────────────*/

export const updateUser = mutation({
    args: {
        userId: v.id("users"),

        firstName: v.optional(v.string()),
        lastName: v.optional(v.string()),

        phone: v.optional(v.string()),

        avatar: v.optional(v.string()),

        dateOfBirth: v.optional(v.string()),
        gender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),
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