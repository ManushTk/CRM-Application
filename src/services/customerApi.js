import axios from "axios";

const API_URL = "http://localhost:5000/customers";

// Get All Customers
export const getCustomers = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Get Customer By ID
export const getCustomerById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Add Customer
export const addCustomer = async (customer) => {
  const response = await axios.post(API_URL, customer);
  return response.data;
};

// Update Customer
export const updateCustomer = async (id, customer) => {
  const response = await axios.put(`${API_URL}/${id}`, customer);
  return response.data;
};

// Delete Customer
export const deleteCustomer = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

// Update Customer Status
export const updateCustomerStatus = async (id, status) => {
  const response = await axios.patch(`${API_URL}/${id}`, {
    status,
  });

  return response.data;
};