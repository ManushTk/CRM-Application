import React from "react";
import { Link } from "react-router-dom";
import { FaUsersSlash } from "react-icons/fa";

const EmptyState = ({
  title = "No Customers Found",
  message = "There are no customers available.",
  buttonText = "Add Customer",
  buttonLink = "/add-customer",
}) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-10 text-center">
      <FaUsersSlash className="text-6xl text-gray-400 mx-auto mb-4" />

      <h2 className="text-2xl font-bold mb-2">{title}</h2>

      <p className="text-gray-500">{message}</p>

      <Link
        to={buttonLink}
        className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        {buttonText}
      </Link>
    </div>
  );
};

export default EmptyState;