'use client';
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product } from '@/lib/data/products';

export interface CartItem {
    product: Product;
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

type CartAction =
    | { type: 'ADD_ITEM'; product: Product; quantity?: number }
    | { type: 'REMOVE_ITEM'; productId: string }
    | { type: 'UPDATE_QTY'; productId: string; quantity: number }
    | { type: 'CLEAR_CART' };

const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existing = state.items.find(i => i.product.id === action.product.id);
            if (existing) {
                return {
                    items: state.items.map(i =>
                        i.product.id === action.product.id
                            ? { ...i, quantity: i.quantity + (action.quantity ?? 1) }
                            : i
                    ),
                };
            }
            return { items: [...state.items, { product: action.product, quantity: action.quantity ?? 1 }] };
        }
        case 'REMOVE_ITEM':
            return { items: state.items.filter(i => i.product.id !== action.productId) };
        case 'UPDATE_QTY':
            return {
                items: state.items.map(i =>
                    i.product.id === action.productId ? { ...i, quantity: action.quantity } : i
                ),
            };
        case 'CLEAR_CART':
            return { items: [] };
        default:
            return state;
    }
};

interface CartContextType {
    items: CartItem[];
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (productId: string) => void;
    updateQty: (productId: string, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    subtotal: number;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    const totalItems = state.items.reduce((s, i) => s + i.quantity, 0);
    const subtotal = state.items.reduce((s, i) => s + i.product.price * i.quantity, 0);

    return (
        <CartContext.Provider value={{
            items: state.items,
            addItem: (p, q) => dispatch({ type: 'ADD_ITEM', product: p, quantity: q }),
            removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', productId: id }),
            updateQty: (id, q) => dispatch({ type: 'UPDATE_QTY', productId: id, quantity: q }),
            clearCart: () => dispatch({ type: 'CLEAR_CART' }),
            totalItems,
            subtotal,
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used inside CartProvider');
    return ctx;
};
