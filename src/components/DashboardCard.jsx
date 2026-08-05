import React from "react";

const DashboardCard = ({ title, value, icon, bgColor }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition duration-300">
      
      <div>
        <h3 className="text-gray-500 text-lg font-medium">
          {title}
        </h3>

        <h2 className="text-3xl font-bold mt-2">
          {value}
        </h2>
      </div>

      <div
        className={`${bgColor} w-14 h-14 rounded-full flex items-center justify-center text-white text-2xl`}
      >
        {icon}
      </div>

    </div>
  );
};

export default DashboardCard;