import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaPlusCircle,
  FaList,
  FaClipboardCheck,
  FaBars,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const menuItems = [
    { to: "/admin/add", label: "Add Product", Icon: FaPlusCircle },
    { to: "/admin/list", label: "List Products", Icon: FaList },
    { to: "/admin/orders", label: "Orders", Icon: FaClipboardCheck },
  ];
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };
  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 bg-indigo-600 p-3 rounded-xl text-white shadow-lg transition-transform duration-300 hover:scale-105 focus:outline-none"
      >
        {isOpen ? (
          <FaTimes className="w-5 h-5 cursor-pointer" />
        ) : (
          <FaBars className="w-5 h-5 cursor-pointer " />
        )}
      </button>
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-950 text-white shadow-lg z-40 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex flex-col h-full justify-between py-10 px-6">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center md-6">
              Admin Dashboard
            </h2>
            {menuItems.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({
                  isActive,
                }) => `flex items-center gap-3  px-4 py-3 rounded-xl transition-colors
              ${isActive ? "bg-linear-to-r from-cyan-400 to-pink-500 text-white shadow-lg scale-105" : "text-gray-200 hover:shadow-md hover:bg-white/10"}`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-semibold ">{label}</span>
              </NavLink>
            ))}
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 justify-center  mt-6 w-full px-4 py-3 bg-red-600 rounded-xl hover:bg-red-700 "
          >
            <FaSignOutAlt className="w-5 h-5" />
            <span className="font-semibold">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
