// src/modules/cart/hooks/useCart.ts

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { useAuth } from "@/context/AuthContext";

/*──1. Queries & Mutations Setup─────────────*/

export const useCart = () => {
    const { convexUser } = useAuth();

    const [isLoading, setIsLoading] =
        useState(false);

    const [isEmpty, setIsEmpty] =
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

    /*──2. Initial Cart Loading ─────────────*/

    useEffect(() => {
        if (!convexUser?._id) {
            setIsLoading(false);
            setIsEmpty(false);
            return;
        }

        if (cartItems === undefined) {
            setIsLoading(true);
            return;
        }

        setIsLoading(false);
        setIsEmpty(cartItems.length === 0);
    }, [
        convexUser?._id,
        cartItems,
    ]);

    /*──3. Helper────────────────────────────*/

    const executeAction = async <T,>(
        action: () => Promise<T>
    ): Promise<T> => {
        setIsLoading(true);

        try {
            return await action();
        } finally {
            setIsLoading(false);
        }
    };

    /*──4. Action Functions──────────────────*/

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

    /*──5. Computed Values───────────────────*/

    const totalItems =
        cartItems?.reduce(
            (total, item) =>
                total + Number(item.quantity),
            0
        ) ?? 0;

    const cartCount =
        cartItems?.length ?? 0;

    /*──6. Return Object─────────────────────*/

    return {
        cartItems: cartItems ?? [],

        totalItems,

        cartCount,

        isLoading,

        isEmpty,

        addItemToCart,

        updateCartQuantity,

        removeItemFromCart,

        clearCart,
    };
};