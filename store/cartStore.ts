/**
 * Zustand Cart Store — FR-1.3 Carrito de Compras
 * Persisted in localStorage using Zustand's persist middleware.
 * Replaces the old React Context + cookie-based cart.
 */
import create from "zustand";
import { persist } from "zustand/middleware";
import { Producto, Variante } from "../data/mockProducts";

// ── Cart Item type (includes talla selection) ──
export type CartItem = {
  productoId: string;
  nombre: string;
  precio: number;
  talla: string;
  cantidad: number;
  imagen: string;
  franquicia: string;
  slug: string;
  varianteId: string;
};

// ── Cart State ──
type CartState = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productoId: string, talla: string) => void;
  updateQuantity: (productoId: string, talla: string, cantidad: number) => void;
  deleteItem: (productoId: string, talla: string) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem: CartItem) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.productoId === newItem.productoId && item.talla === newItem.talla
          );

          if (existingIndex >= 0) {
            // Item already exists → increment quantity
            const updatedItems = [...state.items];
            updatedItems[existingIndex] = {
              ...updatedItems[existingIndex],
              cantidad: updatedItems[existingIndex].cantidad + newItem.cantidad,
            };
            return { items: updatedItems };
          }

          // New item
          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (productoId: string, talla: string) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.productoId === productoId && item.talla === talla
          );

          if (existingIndex < 0) return state;

          const updatedItems = [...state.items];
          if (updatedItems[existingIndex].cantidad <= 1) {
            // Remove entirely
            updatedItems.splice(existingIndex, 1);
          } else {
            updatedItems[existingIndex] = {
              ...updatedItems[existingIndex],
              cantidad: updatedItems[existingIndex].cantidad - 1,
            };
          }
          return { items: updatedItems };
        });
      },

      updateQuantity: (productoId: string, talla: string, cantidad: number) => {
        if (cantidad < 1) return;
        set((state) => {
          const updatedItems = state.items.map((item) =>
            item.productoId === productoId && item.talla === talla
              ? { ...item, cantidad }
              : item
          );
          return { items: updatedItems };
        });
      },

      deleteItem: (productoId: string, talla: string) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productoId === productoId && item.talla === talla)
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.precio * item.cantidad,
          0
        );
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.cantidad, 0);
      },
    }),
    {
      name: "geekdrop-cart", // localStorage key
    }
  )
);
