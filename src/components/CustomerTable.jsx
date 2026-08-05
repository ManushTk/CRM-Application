import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const CustomerTable = ({ customers, onDelete }) => {
  if (customers.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <h2 className="text-xl font-semibold text-gray-500">
          No Customers Found
        </h2>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-5 py-3 text-left">Name</th>
            <th className="px-5 py-3 text-left">Company</th>
            <th className="px-5 py-3 text-left">Phone</th>
            <th className="px-5 py-3 text-left">Status</th>
            <th className="px-5 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr
              key={customer.id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-5 py-4">{customer.name}</td>

              <td className="px-5 py-4">{customer.company}</td>

              <td className="px-5 py-4">{customer.phone}</td>

              <td className="px-5 py-4">
                <StatusBadge status={customer.status} />
              </td>

              <td className="px-5 py-4">
                <div className="flex justify-center gap-2">

                  <Link
                    to={`/customer/${customer.id}`}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    View
                  </Link>

                  <Link
                    to={`/edit-customer/${customer.id}`}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => onDelete(customer.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;