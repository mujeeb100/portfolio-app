// src/components/Sidebar/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Wallet, TrendingUp, Archive, Gift, CreditCard, User } from "lucide-react";

const navItems = [
  { name: "Home", icon: Home, path: "/" },
  { name: "Portfolios", icon: Wallet, path: "/portfolios" },
  { name: "Lumpamentals", icon: TrendingUp, path: "/lumpamentals" },
  { name: "Stack Archives", icon: Archive, path: "/archives" },
  { name: "Refer a Friend", icon: Gift, path: "/refer" },
  { name: "Gift a Subscription", icon: CreditCard, path: "/gift" },
  { name: "Account", icon: User, path: "/account" },
];

const Sidebar = () => {
  return (
    <div className="w-64 flex flex-col p-4 bg-white border-r h-full">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-green-600">capitalmind</h1>
        <p className="text-sm font-semibold text-gray-800">premium</p>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center p-2 rounded-lg transition-colors duration-200 ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
