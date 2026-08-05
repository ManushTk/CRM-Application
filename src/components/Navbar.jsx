import React from "react";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <div>
        <h1 className="text-2xl font-bold text-blue-600">
          Mini CRM
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        <FaUserCircle className="text-3xl text-gray-600" />

        <div>
          <p className="font-semibold text-gray-800">
            Admin
          </p>
          <p className="text-sm text-gray-500">
            CRM Manager
          </p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;