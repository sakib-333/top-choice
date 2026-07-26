import { v } from "convex/values";
import { query } from "../_generated/server";

/*──1. Get All Users────────────────────────────*/

export const getUsers = query({
    args: {},

    handler: async (ctx) => {
        return await ctx.db.query("users").collect();
    },
});

/*──2. Get User By Firebase UID─────────────────*/

export const getUserByFirebaseUid = query({
    args: {
        firebaseUid: v.string(),
    },

    handler: async (ctx, args) => {
        return await ctx.db
            .query("users")
            .withIndex("by_firebaseUid", (q) =>
                q.eq("firebaseUid", args.firebaseUid)
            )
            .unique();
    },
});