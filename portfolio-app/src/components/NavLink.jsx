import React from "react";

const NavLink = ({ item, active }) => (
  <div
    className={`flex items-center p-3 my-1 cursor-pointer transition-colors ${
      active
        ? "bg-gray-100 text-gray-900 font-semibold border-r-4 border-indigo-600 rounded-l-lg"
        : "text-gray-600 hover:bg-gray-50 rounded-lg"
    }`}
  >
    <item.icon
      className={`w-5 h-5 mr-3 ${active ? "text-indigo-600" : "text-gray-500"}`}
    />
    <span>{item.name}</span>
  </div>
);

export default NavLink;
// 