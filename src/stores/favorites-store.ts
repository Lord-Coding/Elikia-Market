import { create } from "zustand";

type FavoritesStore = {
  productIds: string[];
  toggleFavorite: (productId: string) => void;
};

export const useFavoritesStore = create<FavoritesStore>((set) => ({
  productIds: [],
  toggleFavorite: (productId) =>
    set((state) => ({
      productIds: state.productIds.includes(productId)
        ? state.productIds.filter((id) => id !== productId)
        : [...state.productIds, productId],
    })),
}));
