import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Home,
  Briefcase,
  FlaskConical,
  Archive,
  UserPlus,
  Gift,
  User,
  Menu,
  X,
} from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex sticky top-0">
      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "w-64" : "w-18"
        } h-screen bg-white shadow-lg flex flex-col justify-between transition-all duration-300`}
      >
      

        {/* Top Section */}
        <div>
             {/* Toggle Button */}
          <div className="flex justify-end px-4 py-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          {/* Logo */}
          <div className="px-6 py-6 flex items-center">
            {isOpen ? (
              <img
                src="/logo.png" // replace with your logo path
                alt="CapitalMind Logo"
                className="h-28"
              />
            ) : (
              <span className="text-green-600 font-extrabold text-xl">C</span>
            )}
          </div>

          {/* Nav Links */}
          <nav className="px-2 space-y-1">
            <NavLink
              to="/"
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-700 transition-colors"
            >
              <Home size={20} />
              {isOpen && <span>Home</span>}
            </NavLink>

            <NavLink
              to="/portfolio"
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-700 transition-colors"
            >
              <Briefcase size={20} />
              {isOpen && <span>Portfolios</span>}
            </NavLink>

            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-700 transition-colors"
            >
              <FlaskConical size={20} />
              {isOpen && <span>Experimentals</span>}
            </a>

            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-700 transition-colors"
            >
              <Archive size={20} />
              {isOpen && <span>Slack Archives</span>}
            </a>

            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-700 transition-colors"
            >
              <UserPlus size={20} />
              {isOpen && <span>Refer a friend</span>}
            </a>

            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-700 transition-colors"
            >
              <Gift size={20} />
              {isOpen && <span>Gift a subscription</span>}
            </a>

            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-700 transition-colors"
            >
              <User size={20} />
              {isOpen && <span>Account</span>}
            </a>
          </nav>
        </div>

        {/* Bottom Section */}
        <div>
         

          {/* User Info */}
          <div className="px-4 py-4 flex items-center justify-between border-t text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-sm">
                KS
              </div>
              {isOpen && <span className="text-sm font-medium">User</span>}
            </div>
            {isOpen && (
              <div className="text-right">
                <p className="font-medium">CMP2Y</p>
                <p>Valid till Apr 20, 2026</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
