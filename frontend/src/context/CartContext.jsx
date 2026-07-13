import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {

    setCart(prev => {

      const exist = prev.find(food => food.id === item.id);

      if (exist) {
        return prev.map(food =>
          food.id === item.id
            ? { ...food, quantity: food.quantity + 1 }
            : food
        );
      }

      return [
        ...prev,
        {
          ...item,
          quantity: 1
        }
      ];
    });
  };

  const increaseQuantity = (id) => {

    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  };

  const decreaseQuantity = (id) => {

    setCart(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );

  };

  const removeItem = (id) => {

    setCart(prev =>
      prev.filter(item => item.id !== id)
    );

  };
  const clearCart = () => {
  setCart([]);
};

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );

}

export function useCart() {
  return useContext(CartContext);
}