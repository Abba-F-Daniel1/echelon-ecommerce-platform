import React, { createContext, useState, useEffect, useCallback } from 'react';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = useCallback((item) => {
    setWishlist(prevWishlist => {
      if (!Array.isArray(prevWishlist)) {
        console.error('Wishlist is not an array:', prevWishlist);
        return [item];
      }
      if (!prevWishlist.some(wishlistItem => wishlistItem.id === item.id)) {
        return [...prevWishlist, item];
      }
      return prevWishlist;
    });
  }, []);

  const removeFromWishlist = useCallback((itemId) => {
    setWishlist(prevWishlist => {
      if (!Array.isArray(prevWishlist)) {
        console.error('Wishlist is not an array:', prevWishlist);
        return [];
      }
      return prevWishlist.filter(item => item.id !== itemId);
    });
  }, []);

  const isInWishlist = useCallback((itemId) => {
    if (!Array.isArray(wishlist)) {
      console.error('Wishlist is not an array:', wishlist);
      return false;
    }
    return wishlist.some(item => item.id === itemId);
  }, [wishlist]);

  const wishlistCount = Array.isArray(wishlist) ? wishlist.length : 0;

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, wishlistCount }}>
      {children}
    </WishlistContext.Provider>
  );
};