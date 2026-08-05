import { useEffect, useState } from "react";
import {
  FaUsers,
  FaClock,
  FaPhoneAlt,
  FaCheckCircle,
} from "react-icons/fa";

import DashboardCard from "../components/DashboardCard";
import Loading from "../components/Loading";
import { getCustomers } from "../services/customerApi";

const Dashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  const totalCustomers = customers.length;
  const pendingCustomers = customers.filter(
    (customer) => customer.status === "Pending"
  ).length;

  const calledCustomers = customers.filter(
    (customer) => customer.status === "Called"
  ).length;

  const completedCustomers = customers.filter(
    (customer) => customer.status === "Completed"
  ).length;

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <DashboardCard
          title="Total Customers"
          value={totalCustomers}
          icon={<FaUsers />}
          bgColor="bg-blue-600"
        />

        <DashboardCard
          title="Pending"
          value={pendingCustomers}
          icon={<FaClock />}
          bgColor="bg-yellow-500"
        />

        <DashboardCard
          title="Called"
          value={calledCustomers}
          icon={<FaPhoneAlt />}
          bgColor="bg-indigo-500"
        />

        <DashboardCard
          title="Completed"
          value={completedCustomers}
          icon={<FaCheckCircle />}
          bgColor="bg-green-600"
        />

      </div>

      {/* Recent Customers */}

      <div className="mt-10 bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Recent Customers
        </h2>

        {customers.length === 0 ? (
          <p className="text-gray-500">No customers available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">

              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3">Name</th>
                  <th className="text-left p-3">Company</th>
                  <th className="text-left p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {customers.slice(0, 5).map((customer) => (
                  <tr key={customer.id} className="border-t">
                    <td className="p-3">{customer.name}</td>
                    <td className="p-3">{customer.company}</td>
                    <td className="p-3">{customer.status}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;