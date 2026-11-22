import { useContext } from "react";
import { CartContext } from "./CartContextValue";
import type { CartContextType } from "./CartContextValue";

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("значення немає");
  }

  return context;
};
