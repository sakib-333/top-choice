// convex/schema.ts

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        firebaseUid: v.string(),
        firstName: v.string(),
        lastName: v.string(),
        email: v.string(),
        phone: v.string(),
        userType: v.union(v.literal("general"), v.literal("admin")),
        avatar: v.optional(v.string()),
        createdAt: v.float64(),
        updatedAt: v.float64(),
    })
        .index("by_firebaseUid", ["firebaseUid"])
        .index("by_email", ["email"]),
});