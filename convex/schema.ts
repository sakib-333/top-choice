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
        .index("by_status", ["status"]),

    /*──Carts────────────────────────────────────────*/
    carts: defineTable({
        userId: v.id("users"),
        productId: v.id("products"),
        quantity: v.int64(),
        createdAt: v.float64(),
        updatedAt: v.float64(),
    })
        .index("by_userId", ["userId"])
        .index("by_productId", ["productId"])
        .index("by_userId_productId", ["userId", "productId"]),

    /*──Wishlist────────────────────────────────────────*/
    wishlist: defineTable({
        userId: v.id("users"),
        productId: v.id("products"),

        createdAt: v.float64(),
        updatedAt: v.float64(),
    })
        .index("by_userId", ["userId"])
        .index("by_productId", ["productId"])
        .index("by_userId_productId", ["userId", "productId"]),

    /*──Orders────────────────────────────────────────*/
    orders: defineTable({
        userId: v.id("users"),

        orderNumber: v.string(),

        items: v.array(
            v.object({
                productId: v.id("products"),
                name: v.string(),
                price: v.float64(),
                quantity: v.int64(),
                image: v.optional(v.string()),
            })
        ),

        totalAmount: v.float64(),

        paymentStatus: v.union(
            v.literal("pending"),
            v.literal("paid"),
            v.literal("failed"),
            v.literal("refunded")
        ),

        orderStatus: v.union(
            v.literal("pending"),
            v.literal("confirmed"),
            v.literal("processing"),
            v.literal("shipped"),
            v.literal("delivered"),
            v.literal("cancelled")
        ),

        shippingAddress: v.object({
            fullName: v.string(),
            phone: v.string(),
            addressLine: v.string(),
            city: v.string(),
            postalCode: v.optional(v.string()),
        }),

        paymentMethod: v.union(
            v.literal("cash_on_delivery"),
            v.literal("card"),
            v.literal("mobile_banking")
        ),

        createdAt: v.float64(),
        updatedAt: v.float64(),
    })
        .index("by_userId", ["userId"])
        .index("by_orderNumber", ["orderNumber"])
        .index("by_orderStatus", ["orderStatus"]),
});