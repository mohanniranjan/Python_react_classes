import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => { 
  const [products, setProducts] = useState([]);  // store all products 
  const [cart, setCart] = useState([]);          // store cart items 
 
  // Fetch products from FakeStore API 
  useEffect(() => { 
    fetch("https://fakestoreapi.com/products") 
      .then((res) => res.json()) 
      .then((data) => setProducts(data)); 
  }, []); 
 
  // Add to cart 
  const addToCart = (product) => { 
    const isAlreadyInCart = cart.find((item) => item.id === 
product.id); 
    if (!isAlreadyInCart) { 
      setCart([...cart, product]); 
    } 
  }; 
 
  // Remove from cart 
  const removeFromCart = (id) => { 
    setCart(cart.filter((item) => item.id !== id)); 
  }; 
 
  // Provide data to all children 
  return ( 
    <CartContext.Provider 
      value={{ 
        products, 
        cart, 
        addToCart, 
        removeFromCart, 
      }} 
    > 
      {children} 
    </CartContext.Provider> 
  ); 
}; 
