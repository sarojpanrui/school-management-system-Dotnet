import React, { useContext, useState } from "react";
import { Bell, ChevronDown, LogOut, Settings, User } from "lucide-react";
import Profile from "./Profile";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";

type User = {
  name: string;
  email: string;
  role?: string;
};

const Navbar: React.FC = () => {


  const userContext = useContext(UserContext);
  const {currUser} = userContext!;
  
  // const storedUser = localStorage.getItem("user");
  const navigate=useNavigate();
  // let currUser: User | null = null;
  // if (storedUser) {
  //   try {
  //     currUser = JSON.parse(storedUser);
  //   } catch {
  //     console.error("Invalid user data");
  //   }
  // }

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const initials = currUser?.name
    ? currUser.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "G";

  return (
    <div
      className="h-15 w-full flex items-center justify-between px-6 "
      
    >
      {/* Left — breadcrumb / page context */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-medium tracking-widest uppercase text-slate-500">
          Dashboard
        </span>
        <span className="text-slate-700">/</span>
        <span className="text-[11px] font-medium tracking-widest uppercase text-slate-400">
          Overview
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        {/* Notification bell */}
        <button
          className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-slate-900 "
          
        >
          <Bell size={16} className="text-slate-400" />
          {/* Notification dot */}
          <span
            className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full"
            style={{ background: "#3b82f6", boxShadow: "0 0 6px #3b82f6" }}
          />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-700" />

        {/* User dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-3 px-3 py-1.5 rounded-xl transition-colors hover:bg-slate-800"
            style={{ border: "1px solid rgba(255,255,255,0.07)" }}
          >
            {/* Avatar with initials */}
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #6366f1)",
                boxShadow: "0 2px 10px #3b82f630",
                color: "#fff",
              }}
            >
              <img
                  src={currUser?.profileImage || "/default-avatar.png"}
                  alt="profile"
                  className="w-full h-full object-cover "
                />
            </div>

            {/* Name + role */}
            <div className="text-left hidden sm:block ">
              <p className="text-sm font-semibold text-slate-100 leading-tight">
                {currUser?.name || "Guest"}
              </p>
              <p className="text-[10px] text-slate-500 leading-tight capitalize">
                {currUser?.role || "User"}
              </p>
            </div>

            <ChevronDown
              size={14}
              className="text-slate-500 transition-transform duration-200"
              style={{ transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)" }}
            />
          </button>

          {/* Dropdown menu */}
          {dropdownOpen && (
            <div
              className="absolute right-0 mt-2 w-56 rounded-xl overflow-hidden z-50"
              style={{
                background: "linear-gradient(145deg, #131d2e, #0d1520)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
              }}
            >
              {/* User info block */}
              <div
                className="px-4 py-3 border-b"
                style={{ borderColor: "rgba(255,255,255,0.07)" }}
              >
                <p className="text-sm font-semibold text-slate-100">
                  {currUser?.name || "Guest"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {currUser?.email || "No email"}
                </p>
              </div>

              {/* Menu items */}
              <div className="py-1.5">
                <button
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800/60 transition-colors" onClick={()=>navigate("/profile")}
                >
                  <User size={14} className="text-slate-500" />
                  My Profile
                </button>
                <button
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800/60 transition-colors"
                >
                  <Settings size={14} className="text-slate-500" />
                  Settings
                </button>
              </div>

              {/* Divider */}
              <div
                className="mx-3 border-t"
                style={{ borderColor: "rgba(255,255,255,0.07)" }}
              />

              {/* Logout */}
              <div className="py-1.5">
                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    window.location.href = "/";
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors hover:bg-red-500/10"
                  style={{ color: "#f87171" }}
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;