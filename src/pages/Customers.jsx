import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch Customers
  const fetchCustomers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/customers");
      setCustomers(response.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Delete Customer
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3000/customers/${id}`);
      fetchCustomers();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  // Search + Filter
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = customer.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || customer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <h2 className="text-center mt-10 text-xl font-semibold">Loading...</h2>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Customers</h1>

        <Link
          to="/add-customer"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Add Customer
        </Link>
      </div>

      {/* Search & Filter */}

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search customer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded-lg px-4 py-2 flex-1"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option>All</option>
          <option>Pending</option>
          <option>Called</option>
          <option>Follow Up</option>
          <option>Completed</option>
          <option>Closed</option>
        </select>
      </div>

      {/* Table */}

      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Company</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  No customers found.
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-t hover:bg-gray-50">
                  <td className="p-4">{customer.name}</td>

                  <td className="p-4">{customer.company}</td>

                  <td className="p-4">{customer.phone}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium
                        ${
                          customer.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : ""
                        }
                        ${
                          customer.status === "Called"
                            ? "bg-blue-100 text-blue-700"
                            : ""
                        }
                        ${
                          customer.status === "Follow Up"
                            ? "bg-orange-100 text-orange-700"
                            : ""
                        }
                        ${
                          customer.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : ""
                        }
                        ${
                          customer.status === "Closed"
                            ? "bg-red-100 text-red-700"
                            : ""
                        }
                      `}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <Link
                        to={`/customer/${customer.id}`}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded"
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
                        onClick={() => handleDelete(customer.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;
