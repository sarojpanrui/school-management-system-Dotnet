import React, { useMemo, useState } from "react";
import { UserContext } from "../Context/UserContext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { useFormik } from "formik";
import * as Yup from "yup";

import {
  Phone,
  BookOpen,
  Calendar,
  DollarSign,
  Pencil,
  LogOut,
  Users,
  LayoutGrid,
  CheckCircle,
} from "lucide-react";
import toast from "react-hot-toast";

type UserProfile = {
  name: string;
  email: string;
  phone?: string;
  class?: string;
  joinDate?: string;
  salary?: number;
  role?: string;
};

const Profile: React.FC = () => {
  const navigate = useNavigate();

  const userContext = useContext(UserContext);

  const { currUser, updatePassword, updateProfileImage, uploadImage } =
    userContext!;
  const [isopen, setIsopen] = useState<Boolean>(false);
  console.log(isopen);

  const formik = useFormik({
    initialValues: { password: "" },
    validationSchema: Yup.object({
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      if (!currUser) return;

      const res = await updatePassword(currUser.id, values.password);
      console.log(res);
      setIsopen(false);
      toast.success(res.data);
    },
  });

  //  Optimized initials
  const initials = useMemo(() => {
    if (!currUser?.name) return "?";
    return currUser.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }, [currUser]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const infoItems = [
    {
      label: "Phone",
      value: currUser?.phone || "—",
      icon: <Phone size={13} />,
    },
    {
      label: "Role",
      value: currUser?.role || "—",
      icon: <BookOpen size={13} />,
    },
    {
      label: "JoinDate",
      value: currUser?.joinDate || "—",
      icon: <Calendar size={13} />,
    },
    {
      label: "Salary",
      value: currUser?.salary
        ? `₹${currUser.salary.toLocaleString("en-IN")} / mo`
        : "—",
      icon: <DollarSign size={13} />,
    },
  ];

  const stats = [
    {
      num: "128",
      label: "Students",
      color: "#60a5fa",
      icon: <Users size={14} />,
    },
    {
      num: "24",
      label: "Classes",
      color: "#a5b4fc",
      icon: <LayoutGrid size={14} />,
    },
    {
      num: "98%",
      label: "Attendance",
      color: "#4ade80",
      icon: <CheckCircle size={14} />,
    },
  ];

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    console.log(file);
    if (!file || !currUser) return;

    try {
      // Upload image
      const imageUrl = await uploadImage(file);

      // Save URL in DB
      await updateProfileImage(currUser.id, imageUrl);

      toast.success("Profile image updated");

      window.location.reload();
    } catch (err) {
      toast.error("Upload failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#070c14] flex items-center justify-center p-6">
      <div
        className="w-full max-w-md rounded-[28px] p-[1px]"
        style={{
          background:
            "linear-gradient(145deg, #3b82f622, #1e293b 50%, #6366f122)",
        }}
      >
        <div
          className="rounded-[27px] overflow-hidden"
          style={{ background: "linear-gradient(160deg, #111827, #0c1424)" }}
        >
          {/* Banner */}
          <div
            className="relative h-28"
            style={{
              background:
                "linear-gradient(135deg, #1e3a5f, #312e81 50%, #1e1b4b)",
            }}
          >
            <span className="absolute top-3 right-4 text-[10px] px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              {currUser?.role || "User"}
            </span>

            <div className="absolute -bottom-10 left-7 w-20 h-20 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 p-[2px]">
              <div className="w-full h-full rounded-xl overflow-hidden bg-slate-900 relative group">
                <img
                  src={currUser?.profileImage || "/default-avatar.png"}
                  alt="profile"
                  className="w-full h-full object-cover"
                />

                {/* Upload Overlay */}
                <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-white cursor-pointer transition">
                  Change
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 pt-14 pb-6 space-y-5">
            <div>
              <h1 className="text-xl font-bold text-white">
                {currUser?.name || "Guest"}
              </h1>
              <p className="text-sm text-slate-400">
                {currUser?.email || "No email"}
              </p>
            </div>

            {/* Info */}
            <div className="grid grid-cols-2 gap-2">
              {infoItems.map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl bg-slate-800 border border-slate-700"
                >
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-sm text-white flex items-center gap-1">
                    {item.icon}{" "}
                    {item.label == "JoinDate"
                      ? new Date(item.value).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 text-center bg-slate-800 rounded-xl divide-x divide-slate-700">
              {stats.map((s) => (
                <div key={s.label} className="py-3">
                  <p className="font-bold" style={{ color: s.color }}>
                    {s.num}
                  </p>
                  <p className="text-xs text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-xl text-sm flex items-center justify-center gap-2"
                onClick={() => setIsopen(true)}
              >
                <Pencil size={14} /> Edit Password
              </button>

              <button
                onClick={handleLogout}
                className="flex-1 bg-slate-800 border border-slate-700 py-2 rounded-xl text-sm flex items-center justify-center gap-2 hover:text-red-400"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>

            {isopen && (
              <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                <div className="bg-slate-700 rounded-xl p-6 w-[350px] shadow-lg">
                  <h2 className="text-xl font-semibold mb-4 text-white">
                    Update Password
                  </h2>

                  <form
                    onSubmit={formik.handleSubmit}
                    className="flex flex-col gap-3"
                  >
                    <input
                      type="password"
                      name="password"
                      placeholder="Enter new password"
                      className="border p-2 rounded"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />

                    {formik.touched.password && formik.errors.password && (
                      <p className="text-red-500 text-sm">
                        {formik.errors.password}
                      </p>
                    )}

                    <div className="flex justify-end gap-2 mt-3">
                      <button
                        type="button"
                        onClick={() => setIsopen(false)}
                        className="px-3 py-1 bg-gray-300 rounded"
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="px-3 py-1 bg-blue-600 text-white rounded"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
