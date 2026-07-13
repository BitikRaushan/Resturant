import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import CustomerLogin from './pages/CustomerLogin';
import CustomerDashboard from './pages/CustomerDashboard';
import CartPage from './pages/CartPage';
import ManagerDashboard from './pages/ManagerDashboard';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/table/:tableId" element={<CustomerLogin />} />
          <Route path="/menu" element={<CustomerDashboard />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          <Route path="*" element={<Navigate to="/table/1" replace />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}