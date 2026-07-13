import { createContext, useContext, useState } from "react";

const OrdersContext = createContext();

export function OrdersProvider({ children }) {

  const [orders, setOrders] = useState([]);
  const completeOrder = (id) => {

    setOrders(prev =>
        prev.filter(order => order.id !== id)
    );

};

  const submitOrder = (cart, total) => {

    const newOrder = {
      id: Date.now(),
      table: 8,
      items: cart,
      total,
    };

    setOrders(prev => [...prev, newOrder]);
  };

  return (
    <OrdersContext.Provider
      value={{
        orders,
        submitOrder,
        completeOrder
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrdersContext);
}