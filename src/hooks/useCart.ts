// src/modules/cart/hooks/useCart.ts

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { useAuth } from "@/context/AuthContext";

/*──1. Queries & Mutations Setup─────────────*/

export const useCart = () => {
    const { convexUser } = useAuth();

    const [isActionLoading, setIsActionLoading] =
        useState(false);

    const cartItems = useQuery(
        api.carts.queries.getCartByUserId,
        convexUser?._id
            ? {
                userId: convexUser._id,
            }
            : "skip"
    );

    const addToCartMutation = useMutation(
        api.carts.mutations.addToCart
    );

    const updateCartQuantityMutation =
        useMutation(
            api.carts.mutations
                .updateCartQuantity
        );

    const removeFromCartMutation = useMutation(
        api.carts.mutations.removeFromCart
    );

    const clearCartMutation = useMutation(
        api.carts.mutations.clearCart
    );

    /*──2. Helper────────────────────────────*/

    const executeAction = async <T,>(
        action: () => Promise<T>
    ): Promise<T> => {
        setIsActionLoading(true);

        try {
            return await action();
        } finally {
            setIsActionLoading(false);
        }
    };

    /*──3. Action Functions──────────────────*/

    const addItemToCart = async (
        productId: Id<"products">,
        quantity: number = 1
    ) => {
        if (!convexUser?._id) {
            throw new Error("User is required");
        }

        return executeAction(() =>
            addToCartMutation({
                userId: convexUser._id,
                productId,
                quantity: BigInt(quantity),
            })
        );
    };

    const updateCartQuantity = async (
        cartId: Id<"carts">,
        quantity: number
    ) => {
        return executeAction(() =>
            updateCartQuantityMutation({
                cartId,
                quantity: BigInt(quantity),
            })
        );
    };

    const removeItemFromCart = async (
        cartId: Id<"carts">
    ) => {
        return executeAction(() =>
            removeFromCartMutation({
                cartId,
            })
        );
    };

    const clearCart = async () => {
        if (!convexUser?._id) {
            throw new Error("User is required");
        }

        return executeAction(() =>
            clearCartMutation({
                userId: convexUser._id,
            })
        );
    };

    /*──4. Computed Values───────────────────*/

    const totalItems =
        cartItems?.reduce(
            (total, item) =>
                total + Number(item.quantity),
            0
        ) ?? 0;

    const cartCount = cartItems?.length ?? 0;

    const isLoading =
        (!!convexUser?._id &&
            cartItems === undefined) ||
        isActionLoading;

    const isEmpty =
        !isLoading &&
        (cartItems?.length ?? 0) === 0;

    /*──5. Return Object─────────────────────*/

    return {
        cartItems: cartItems ?? [],

        totalItems,

        cartCount,

        isLoading,

        isActionLoading,

        isEmpty,

        addItemToCart,

        updateCartQuantity,

        removeItemFromCart,

        clearCart,
    };
};