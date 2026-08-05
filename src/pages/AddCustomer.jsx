import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";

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

      await axios.post("http://localhost:3000/customers", customer);

      alert("Customer added successfully!");

      reset();
      navigate("/customers");
    } catch (error) {
      console.error(error);
      alert("Failed to add customer.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow mt-8">
      <h1 className="text-3xl font-bold mb-6">Add Customer</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Name */}
        <div>
          <label className="block mb-2 font-medium">Full Name</label>

          <input
            type="text"
            placeholder="Enter customer name"
            {...register("name", {
              required: "Name is required",
            })}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-medium">Email</label>

          <input
            type="email"
            placeholder="Enter email"
            {...register("email", {
              required: "Email is required",
            })}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2 font-medium">Phone</label>

          <input
            type="text"
            placeholder="Enter phone number"
            {...register("phone", {
              required: "Phone number is required",
            })}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>

        {/* Company */}
        <div>
          <label className="block mb-2 font-medium">Company</label>

          <input
            type="text"
            placeholder="Company name"
            {...register("company", {
              required: "Company is required",
            })}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.company && (
            <p className="text-red-500 text-sm mt-1">
              {errors.company.message}
            </p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="block mb-2 font-medium">City</label>

          <input
            type="text"
            placeholder="Enter city"
            {...register("city")}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block mb-2 font-medium">Status</label>

          <select
            {...register("status")}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            defaultValue="Pending"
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
          <label className="block mb-2 font-medium">Notes</label>

          <textarea
            rows="5"
            placeholder="Write notes..."
            {...register("notes")}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            {isSubmitting ? "Saving..." : "Add Customer"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/customers")}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCustomer;
