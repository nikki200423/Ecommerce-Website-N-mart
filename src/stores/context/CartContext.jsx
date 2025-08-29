{/*import { useContext } from "react";
import { createContext, useState } from "react";

const CartContext = createContext()

 export const CartProvider = ({children}) =>{
    const [cartItems, setcartItems ] = useState()

    const addTocart =(item)=>{
        setcartItems([...cartItems, item])
    }

   const removeFromcart = (item)=>{
    setcartItems(cartItems.filter((apple)=> apple!== item))
   } 


   return(
    <CartContext.Provider value={{cartItems, addTocart, removeFromcart}}>
        {children}
    </CartContext.Provider>
   )
}

export const useCart =()=>{
    return useContext(CartContext);
};*/}
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  const removeFromCart = (item) => {
    setCartItems(cartItems.filter((apple) => apple !== item));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};
