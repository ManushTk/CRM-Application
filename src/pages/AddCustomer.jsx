import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { addCustomer } from "../services/customerApi";

const AddCustomer = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const customer = {
        ...data,
        createdAt: new Date().toISOString().split("T")[0],
      };

      await addCustomer(customer);

      alert("Customer added successfully!");

      reset();
      navigate("/customers");
    } catch (error) {
      console.error(error);
      alert("Failed to add customer.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-lg mt-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Add Customer
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Name */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter customer name"
            {...register("name", {
              required: "Name is required",
            })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.name && (
            <p className="text-red-500 text-sm mt-1">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email",
              },
            })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Phone
          </label>

          <input
            type="text"
            placeholder="Enter phone number"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Enter a valid 10-digit phone number",
              },
            })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Company */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Company
          </label>

          <input
            type="text"
            placeholder="Enter company name"
            {...register("company", {
              required: "Company is required",
            })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.company && (
            <p className="text-red-500 text-sm mt-1">
              {errors.company.message}
            </p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            City
          </label>

          <input
            type="text"
            placeholder="Enter city"
            {...register("city", {
              required: "City is required",
            })}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.city && (
            <p className="text-red-500 text-sm mt-1">
              {errors.city.message}
            </p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Status
          </label>

          <select
            {...register("status")}
            defaultValue="Pending"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Pending">Pending</option>
            <option value="Called">Called</option>
            <option value="Follow Up">Follow Up</option>
            <option value="Completed">Completed</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Notes */}
        <div className="md:col-span-2">
          <label className="block mb-2 font-medium text-gray-700">
            Notes
          </label>

          <textarea
            rows="4"
            placeholder="Write notes..."
            {...register("notes")}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
          >
            {isSubmitting ? "Saving..." : "Add Customer"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/customers")}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCustomer;