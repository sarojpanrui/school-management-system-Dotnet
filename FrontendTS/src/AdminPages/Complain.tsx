import React, { useContext, useState } from "react";
import ComplainCard from "../Components/ComplainCard";
import { ComplaintContext } from "../Context/ComplaintContext";
import Sidebar from "../Components/Sideber";
import {
  Search,
  Filter,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

type Complaint = {
  id: number;
  description: string;
  userName: string;
  state: string;
  createdAt?: string;
};

type StatusFilter = "All" | "Pending" | "Resolved" | "In Progress";

const statusFilters: {
  label: StatusFilter;
  icon: React.ReactNode;
  color: string;
  activeBg: string;
  activeText: string;
  activeBorder: string;
}[] = [
  {
    label: "All",
    icon: <Filter size={14} />,
    color: "#94a3b8",
    activeBg: "#334155",
    activeText: "#f1f5f9",
    activeBorder: "#475569",
  },
  {
    label: "Pending",
    icon: <Clock size={14} />,
    color: "#f59e0b",
    activeBg: "#f59e0b18",
    activeText: "#fbbf24",
    activeBorder: "#f59e0b44",
  },
  {
    label: "In Progress",
    icon: <AlertCircle size={14} />,
    color: "#60a5fa",
    activeBg: "#3b82f618",
    activeText: "#93c5fd",
    activeBorder: "#3b82f644",
  },
  {
    label: "Resolved",
    icon: <CheckCircle size={14} />,
    color: "#22c55e",
    activeBg: "#22c55e18",
    activeText: "#4ade80",
    activeBorder: "#22c55e44",
  },
];

const statConfig = [
  {
    label: "Total",
    key: "all",
    color: "#60a5fa",
    bg: "#3b82f618",
    border: "#3b82f633",
    icon: <Filter size={16} />,
  },
  {
    label: "Pending",
    key: "Pending",
    color: "#fbbf24",
    bg: "#f59e0b18",
    border: "#f59e0b33",
    icon: <Clock size={16} />,
  },
  {
    label: "In Progress",
    key: "In Progress",
    color: "#93c5fd",
    bg: "#3b82f618",
    border: "#3b82f633",
    icon: <AlertCircle size={16} />,
  },
  {
    label: "Resolved",
    key: "Resolved",
    color: "#4ade80",
    bg: "#22c55e18",
    border: "#22c55e33",
    icon: <CheckCircle size={16} />,
  },
];

const Complain = () => {
  const complainContext = useContext(ComplaintContext);
  const {
    complaints,
    loader,
    fetchComplaints,
    deleteComplaints,
    updateComplaints,
    createComplaints,
  } = complainContext!;

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const stored = localStorage.getItem("user");
      const user = stored ? JSON.parse(stored) : null;

      const payload = {
        description: formData.description,
        userName: user?.name,
        userId: user?.id,
        state: "Pending",
      };

      await createComplaints(payload);

      setShowModal(false);
      setFormData({ description: "" });
    } catch (err) {
      console.error(err);
    }
  };
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All");

  const filtered = complaints.filter((c) => {
    const searchText = search?.toLowerCase() || "";

    const matchesStatus = activeFilter === "All" || c.state === activeFilter;

    const matchesSearch =
      c.userName?.toLowerCase().includes(searchText) ||
      c.description?.toLowerCase().includes(searchText);

    return matchesStatus && matchesSearch;
  });

  const getCount = (key: string) =>
    key === "all"
      ? complaints.length
      : complaints.filter((c) => c.state === key).length;

  return (
    <div className="bg-slate-900 text-white  space-y-6 flex flex-row gap-5 ">
      {/* <div className="">
        <Sidebar />
      </div> */}

      <div className="flex-1 ">
        <div className="sticky top-0 z-50 bg-slate-900 backdrop-blur-md border-b border-slate-800">
          <div className="p-4 flex flex-col gap-4">
            {/* Header + Search */}
            <div className="flex flex-row justify-between items-center flex-wrap gap-4">
              <div className="">
                <p className="text-xs font-medium tracking-widest uppercase text-slate-500 mb-1">
                  Management
                </p>
                <h1 className="text-3xl font-bold text-white">Complaints</h1>
              </div>

              {/* Search */}
              <div className="relative flex gap-5">
                <div>
                  <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-4 rounded-lg text-sm font-semibold"
                  >
                    + Add Complaint
                  </button>
                </div>
                {/* <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                /> */}
                <input
                  type="text"
                  placeholder="Search by name or description..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-sm text-slate-200 placeholder-slate-500 rounded-xl pl-9 pr-4 py-2.5 w-72 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {statConfig.map((s) => (
                <div
                  key={s.key}
                  className="rounded-xl p-4 flex items-center gap-3 border"
                  style={{ background: s.bg, borderColor: s.border }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ background: `${s.color}22`, color: s.color }}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-xl font-bold" style={{ color: s.color }}>
                      {getCount(s.key)}
                    </p>
                    <p className="text-xs text-slate-400">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              {statusFilters.map((f) => {
                const isActive = activeFilter === f.label;
                return (
                  <button
                    key={f.label}
                    onClick={() => setActiveFilter(f.label)}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border"
                    style={
                      isActive
                        ? {
                            background: f.activeBg,
                            color: f.activeText,
                            borderColor: f.activeBorder,
                          }
                        : {
                            background: "#1e293b",
                            color: "#64748b",
                            borderColor: "#334155",
                          }
                    }
                  >
                    {f.icon}
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-700/50 flex-1" />

        {/* Grid or States */}
        {loader ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-10 h-10 border-2 border-slate-700 border-t-blue-500 rounded-full animate-spin" />
            <p className="text-slate-500 text-sm">Loading complaints...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-48 gap-3">
            <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center">
              <AlertCircle size={24} className="text-slate-500" />
            </div>
            <p className="text-slate-400 font-medium">No complaints found</p>
            <p className="text-slate-600 text-sm">
              Try adjusting your search or filter
            </p>
          </div>
        ) : (
          // <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-1 border border-white h-[50%] overflow-hidden">
          //   {filtered.map((item) => (
          //     <ComplainCard
          //       key={item.id}
          //       id={item.id}
          //       description={item.description}
          //       username={item.userName}
          //       status={item.state as any}
          //       createdAt={item.createdAt}
          //     />
          //   ))}
          // </div>

          <div className="p-4 h-[calc(100vh-100px)] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((item) => (
                <ComplainCard
                  key={item.id}
                  id={item.id}
                  description={item.description}
                  username={item.userName}
                  userid={item.userId}
                  status={item.state as any}
                  createdAt={item.createdAt}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-slate-800 p-6 rounded-xl w-[400px] border border-slate-700">
            <h2 className="text-xl font-semibold mb-4">Add Complaint</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea
                placeholder="Enter complaint description..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full p-3 rounded-lg bg-slate-700 border border-slate-600 text-sm outline-none focus:border-blue-500"
                rows={4}
                required
              />

              {/* Buttons */}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-red-500 px-3 py-1 rounded"
                >
                  Cancel
                </button>

                <button type="submit" className="bg-blue-600 px-3 py-1 rounded">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Complain;
