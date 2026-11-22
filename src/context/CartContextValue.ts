import { createContext } from "react";
import type { Product } from "../types/product";
import type { CartItem } from "../types/cart";
import type { Dispatch, SetStateAction } from "react";

export type CartContextType = [
  CartItem[],
  Dispatch<SetStateAction<CartItem[]>>,
  addToCart: (product: Product) => void,
  removeFromCart: (productId: number) => void,
  increaseQuantity: (productId: number) => void,
  decreaseQuantity: (productId: number) => void,
];

export const CartContext = createContext<CartContextType | null>(null);
