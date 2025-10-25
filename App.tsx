// Fix: Create full content for App.tsx to set up routing and layout.
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';

import Header from './components/Header';
import Footer from './components/Footer';
import AdminLayout from './components/AdminLayout';
import StaffLayout from './components/StaffLayout';
import { HomePage, MenuPage, CartPage, AboutPage, PaymentPage, OrderSuccessPage } from './pages/CustomerPages';
import { StaffDashboardPage } from './pages/StaffPages';
import { AdminDashboardPage, AdminMenuPage, AdminOrdersPage, AdminDealsPage, AdminStaffPage } from './pages/AdminPages';
import { PortalLoginPage } from './pages/AuthPages';

const CustomerLayout = () => (
    <div className="flex flex-col min-h-screen bg-brand-light">
        <Header />
        <main className="flex-grow">
            <Outlet />
        </main>
        <Footer />
    </div>
);

const ProtectedAdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { state } = useAppContext();
    if (state.user?.role !== 'admin') {
        return <Navigate to="/portal-login" replace />;
    }
    return children;
};

const ProtectedStaffRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { state } = useAppContext();
    if (state.user?.role !== 'staff') {
        return <Navigate to="/portal-login" replace />;
    }
    return children;
};


const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<CustomerLayout />}>
            <Route index element={<HomePage />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="payment" element={<PaymentPage />} />
            <Route path="order-success" element={<OrderSuccessPage />} />
          </Route>

          <Route path="/staff" element={<ProtectedStaffRoute><StaffLayout /></ProtectedStaffRoute>}>
             <Route index element={<StaffDashboardPage />} />
             <Route path="dashboard" element={<StaffDashboardPage />} />
          </Route>

          <Route path="/admin" element={<ProtectedAdminRoute><AdminLayout /></ProtectedAdminRoute>}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="menu" element={<AdminMenuPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="deals" element={<AdminDealsPage />} />
            <Route path="staff" element={<AdminStaffPage />} />
          </Route>
          
          <Route path="/portal-login" element={<PortalLoginPage />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;