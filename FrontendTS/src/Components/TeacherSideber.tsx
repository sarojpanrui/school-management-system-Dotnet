import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Bell,
  MessageSquareWarning,
  Calendar
} from "lucide-react";
import toast from "react-hot-toast";

type MenuItem = {
  name: string;
  icon: React.ReactNode;
  path: string;
};

const TeacherSideber: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);

  const menu: MenuItem[] = [
      {
        name: "Dashboard",
        icon: <LayoutDashboard size={20} />,
        path: "/teacher",
      },
      { name: "Students", icon: <Users size={20} />, path: "/teacher/students" },
      
      {
    name: "Schedule",
    icon: <Calendar size={20} />,
    path: "/teacher/schedule"
  },
      { name: "Notices", icon: <Bell size={20} />, path: "/notices" },
      {
        name: "Complaint",
        icon: <MessageSquareWarning size={20} />,
        path: "/complaints",
      },
    ];

  const logout = () => {
    localStorage.clear();
    toast.success("Logout successfully")
    navigate("/");
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={`h-screen ${
        isOpen ? "w-64" : "w-20"
      } bg-slate-900 text-white border-r border-slate-700 p-4 flex flex-col justify-between transition-all duration-300 overflow-hidden`}
    >
      {/* Top */}
      <div>
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between mb-6">
          {isOpen && <h1 className="text-xl font-bold">EduManager</h1>}

          <button onClick={handleToggle} className="c cursor-pointer">
            {isOpen ? (
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="35"
                  height="35"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-chevrons-left-icon lucide-chevrons-left"
                >
                  <path d="m11 17-5-5 5-5" />
                  <path d="m18 17-5-5 5-5" />
                </svg>
              </span>
            ) : (
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="35"
                  height="35"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-chevrons-right-icon lucide-chevrons-right"
                >
                  <path d="m6 17 5-5-5-5" />
                  <path d="m13 17 5-5-5-5" />
                </svg>
              </span>
            )}
          </button>
        </div>

        {/* Menu */}
        <div className="flex flex-col gap-2">
          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center ${
                  isOpen ? "gap-3" : "justify-center"
                } p-3 rounded-lg transition
                ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-slate-800 text-slate-300"
                }`
              }
            >
              {item.icon}
              {isOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom Logout */}
      <div
        onClick={logout}
        className={`flex items-center ${
          isOpen ? "gap-3" : "justify-center"
        } p-3 border-t border-slate-700 cursor-pointer hover:bg-slate-800 rounded-lg transition`}
      >
        <span className="text-red-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-log-out-icon lucide-log-out"
          >
            <path d="m16 17 5-5-5-5" />
            <path d="M21 12H9" />
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          </svg>
        </span>
        {isOpen && <span className="text-red-600">Logout</span>}
      </div>
    </div>
  );
};

export default TeacherSideber;
