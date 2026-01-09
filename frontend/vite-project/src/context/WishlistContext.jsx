/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";
import { getWishlist } from "../services/api/wishlist.service";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const wishlistCount = wishlist.length;

  const loadWishlist = async () => {
    try {
      const res = await getWishlist();
      setWishlist(res.data.products || []);
    } catch (err) {
      console.log("wishlist load error:", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    const load = async () => {
      await loadWishlist();
    };

    load();
  }, []);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount,
        loadWishlist,
        setWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};