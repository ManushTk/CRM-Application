import React from "react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-md w-full">
        
        <FaExclamationTriangle className="text-6xl text-red-500 mx-auto mb-4" />

        <h1 className="text-6xl font-bold text-gray-800">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-700 mt-3">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-3">
          Sorry, the page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          Go to Dashboard
        </Link>

      </div>
    </div>
  );
};

export default NotFound;