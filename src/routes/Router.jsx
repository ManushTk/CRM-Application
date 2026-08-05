import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Customers from "../pages/Customers";
import AddCustomer from "../pages/AddCustomer";
import EditCustomer from "../pages/EditCustomer";
import CustomerDetails from "../pages/CustomerDetails";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Dashboard />
      </Layout>
    ),
  },
  {
    path: "/customers",
    element: (
      <Layout>
        <Customers />
      </Layout>
    ),
  },
  {
    path: "/add-customer",
    element: (
      <Layout>
        <AddCustomer />
      </Layout>
    ),
  },
  {
    path: "/edit-customer/:id",
    element: (
      <Layout>
        <EditCustomer />
      </Layout>
    ),
  },
  {
    path: "/customer/:id",
    element: (
      <Layout>
        <CustomerDetails />
      </Layout>
    ),
  },
  {
    path: "/profile",
    element: (
      <Layout>
        <Profile />
      </Layout>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

const Router = () => {
  return <RouterProvider router={router} />;
};

export default Router;
