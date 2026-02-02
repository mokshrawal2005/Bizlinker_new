import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";

const DemoCartContext = createContext(undefined);

const STORAGE_KEY = "demo-cart-items";

export const DemoCartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (newItem) => {
    const id = `${newItem.category}-${newItem.name}`.replace(/\s+/g, "-").toLowerCase();
    
    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.id === id);
      
      if (existingIndex >= 0) {
        // Update quantity if item exists
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + newItem.quantity,
        };
        return updated;
      }
      
      // Add new item
      return [...prev, { ...newItem, id }];
    });

    toast({
      title: "Added to cart",
      description: `${newItem.quantity} x ${newItem.name} added to your cart`,
    });
  };

  const updateQuantity = (id, quantity) => {
    setItems(prev => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;

      if (quantity < item.minOrder) {
        toast({
          title: "Minimum quantity required",
          description: `You must buy at least ${item.minOrder} units for this product.`,
          variant: "destructive",
        });
        return prev;
      }

      if (quantity <= 0) {
        return prev.filter(i => i.id !== id);
      }

      return prev.map(i => (i.id === id ? { ...i, quantity } : i));
    });
  };

  const removeItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Removed from cart",
      description: "Item has been removed from your cart",
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <DemoCartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </DemoCartContext.Provider>
  );
};

export const useDemoCart = () => {
  const context = useContext(DemoCartContext);
  if (!context) {
    throw new Error("useDemoCart must be used within a DemoCartProvider");
  }
  return context;
};