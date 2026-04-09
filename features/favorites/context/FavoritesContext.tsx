import React, { createContext, useContext, useState } from "react";

export interface FavoriteItem {
  productId: string;
}

export interface FavoritesContextType {
  favorites: FavoriteItem[];
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export function FavoritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([
    { productId: "1" },
    { productId: "2" },
  ]);

  const addFavorite = (productId: string) => {
    setFavorites((prev) => {
      if (prev.some((fav) => fav.productId === productId)) {
        return prev;
      }
      return [...prev, { productId }];
    });
  };

  const removeFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.filter((fav) => fav.productId !== productId)
    );
  };

  const isFavorite = (productId: string) => {
    return favorites.some((fav) => fav.productId === productId);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return context;
}
