import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserPlus,
  FaUser,
} from "react-icons/fa";

const Sidebar = () => {
  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-5">
      {/* Logo */}
      <h2 className="text-2xl font-bold text-white mb-8">
        Mini CRM
      </h2>

      {/* Navigation */}
      <nav className="space-y-2">
        <NavLink to="/" className={linkClasses}>
          <FaTachometerAlt />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/customers" className={linkClasses}>
          <FaUsers />
          <span>Customers</span>
        </NavLink>

        <NavLink to="/add-customer" className={linkClasses}>
          <FaUserPlus />
          <span>Add Customer</span>
        </NavLink>

        <NavLink to="/profile" className={linkClasses}>
          <FaUser />
          <span>Profile</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;