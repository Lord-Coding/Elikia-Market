import { create } from "zustand";

export type CartItem = {
  prodId: string;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  addItem: (prodId: string, quantity?: number) => void;
  updateQuantity: (prodId: string, quantity: number) => void;
};

const initialItems: CartItem[] = [
  { prodId: "p1", quantity: 2 },
  { prodId: "p3", quantity: 1 },
  { prodId: "p2", quantity: 1 },
];

export const useCartStore = create<CartStore>((set) => ({
  items: initialItems,
  addItem: (prodId, quantity = 1) =>
    set((state) => {
      const itemExists = state.items.some((item) => item.prodId === prodId);

      return {
        items: itemExists
          ? state.items.map((item) =>
              item.prodId === prodId
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            )
          : [...state.items, { prodId, quantity }],
      };
    }),
  updateQuantity: (prodId, quantity) =>
    set((state) => ({
      items:
        quantity === 0
          ? state.items.filter((item) => item.prodId !== prodId)
          : state.items.map((item) =>
              item.prodId === prodId ? { ...item, quantity } : item,
            ),
    })),
}));
