import React from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhoneAlt,
  FaBriefcase,
} from "react-icons/fa";

const Profile = () => {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="bg-white rounded-xl shadow-lg p-8">

        <div className="flex flex-col items-center">
          <FaUserCircle className="text-8xl text-blue-600" />

          <h1 className="text-3xl font-bold text-gray-800 mt-4">
            Admin
          </h1>

          <p className="text-gray-500">
            CRM Manager
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="flex items-center gap-4 border rounded-lg p-4">
            <FaEnvelope className="text-blue-600 text-xl" />
            <div>
              <p className="text-gray-500 text-sm">Email</p>
              <p className="font-semibold">admin@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border rounded-lg p-4">
            <FaPhoneAlt className="text-green-600 text-xl" />
            <div>
              <p className="text-gray-500 text-sm">Phone</p>
              <p className="font-semibold">+91 9876543210</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border rounded-lg p-4">
            <FaBriefcase className="text-purple-600 text-xl" />
            <div>
              <p className="text-gray-500 text-sm">Role</p>
              <p className="font-semibold">CRM Administrator</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border rounded-lg p-4">
            <FaUserCircle className="text-orange-500 text-xl" />
            <div>
              <p className="text-gray-500 text-sm">Username</p>
              <p className="font-semibold">admin</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;