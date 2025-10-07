import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Home, BarChart2 } from "lucide-react"; // Icons from lucide-react

// Navigation links configuration
const navLinks = [
  { name: "Home", path: "/", icon: Home },
  { name: "Portfolio", path: "/portfolio", icon: BarChart2 },
];

// Tailwind classes for link styling
const baseLinkClass =
  "flex items-center space-x-3 p-3 text-lg font-medium transition-colors duration-200 rounded-lg";
const activeLinkClass = "bg-indigo-600 text-white shadow-lg";
const inactiveLinkClass =
  "text-indigo-200 hover:bg-indigo-700 hover:text-white";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  // Sidebar content (used for both desktop and mobile)
  const sidebarContent = (
    <nav className="flex flex-col space-y-2 p-4">
      <div className="text-2xl font-bold text-white mb-6 border-b border-indigo-500 pb-3">
        QodeInvest
      </div>
      {navLinks.map((link) => {
        const isActive = location.pathname === link.path;
        const Icon = link.icon;

        return (
          <Link
            key={link.name}
            to={link.path}
            onClick={() => setIsOpen(false)} // Close menu on mobile click
            className={`${baseLinkClass} ${
              isActive ? activeLinkClass : inactiveLinkClass
            }`}
          >
            <Icon className="w-6 h-6" />
            <span>{link.name}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* ---------------------------------- */}
      {/* DESKTOP SIDEBAR (Large Screens) */}
      {/* ---------------------------------- */}
      <aside className="hidden lg:block fixed top-0 left-0 h-screen w-64 bg-indigo-800 shadow-2xl z-10">
        {sidebarContent}
      </aside>

      {/* ---------------------------------- */}
      {/* MOBILE HEADER (Small Screens) */}
      {/* ---------------------------------- */}
      <header className="lg:hidden fixed top-0 w-full bg-indigo-800 shadow-md z-20 p-4 flex justify-between items-center">
        <div className="text-xl font-bold text-white">QodeInvest</div>
        <button
          onClick={toggleMenu}
          className="text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* MOBILE MENU OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 z-10 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleMenu}
        >
          <div
            className="fixed top-0 left-0 h-screen w-64 bg-indigo-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the sidebar
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
