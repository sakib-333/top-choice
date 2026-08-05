// convex/schema.ts

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    /*──Users──────────────────────────────────────────*/
    users: defineTable({
        firebaseUid: v.string(),
        firstName: v.string(),
        lastName: v.string(),
        email: v.string(),
        phone: v.optional(v.string()),
        userType: v.optional(v.union(v.literal("general"), v.literal("admin"))),
        dateOfBirth: v.optional(v.string()),
        gender: v.optional(v.union(v.literal("male"), v.literal("female"), v.literal("other"))),    
        avatar: v.string(),
        createdAt: v.float64(),
        updatedAt: v.float64(),
    })
        .index("by_firebaseUid", ["firebaseUid"])
        .index("by_email", ["email"]),

    /*──Categories─────────────────────────────────────*/
    categories: defineTable({
        name: v.string(),

        description: v.optional(v.string()),

        status: v.union(
            v.literal("active"),
            v.literal("inactive")
        ),

        createdAt: v.float64(),
        updatedAt: v.float64(),
    })
        .index("by_name", ["name"])
        .index("by_status", ["status"]),

    /*──Products───────────────────────────────────────*/
    products: defineTable({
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

        createdAt: v.float64(),
        updatedAt: v.float64(),
    })
        .index("by_category", ["categoryId"])
        .index("by_status", ["status"])
});