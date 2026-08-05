import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCustomerById } from "../services/customerApi";

const CustomerDetails = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    fetchCustomer();
  }, []);

  const fetchCustomer = async () => {
    try {
      const data = await getCustomerById(id);
      setCustomer(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load customer.");
    }
  };

  if (!customer) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white shadow rounded-xl p-8 mt-8">
      <h1 className="text-3xl font-bold mb-6">Customer Details</h1>

      <div className="space-y-4">
        <p>
          <strong>Name:</strong> {customer.name}
        </p>
        <p>
          <strong>Email:</strong> {customer.email}
        </p>
        <p>
          <strong>Phone:</strong> {customer.phone}
        </p>
        <p>
          <strong>Company:</strong> {customer.company}
        </p>
        <p>
          <strong>City:</strong> {customer.city}
        </p>
        <p>
          <strong>Status:</strong> {customer.status}
        </p>
        <p>
          <strong>Notes:</strong> {customer.notes}
        </p>
        <p>
          <strong>Created At:</strong> {customer.createdAt}
        </p>
      </div>

      <Link
        to="/customers"
        className="inline-block mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Back
      </Link>
    </div>
  );
};

export default CustomerDetails;
