import React, { useContext } from "react";
import { User, AlertCircle, Pencil, Trash2 } from "lucide-react";
import { ComplaintContext } from "../Context/ComplaintContext";
import { useState } from "react";
import { UserContext } from "../Context/UserContext";

type ComplaintProps = {
  id: number;
  description: string;
  username: string;
  userid:number,
  status: string;
  createdAt?: string;
};

const statusConfig: Record<
  string,
  {
    gradient: string;
    border: string;
    bar: string;
    iconColor: string;
    badgeBg: string;
    badgeText: string;
    badgeBorder: string;
    label: string;
  }
> = {
  Pending: {
    gradient: "linear-gradient(135deg, #f59e0b44, #1e293b, #3b82f644)",
    border: "#f59e0b33",
    bar: "linear-gradient(90deg, transparent, #f59e0b, transparent)",
    iconColor: "#f59e0b",
    badgeBg: "#f59e0b18",
    badgeText: "#fbbf24",
    badgeBorder: "#f59e0b33",
    label: " Pending",
  },
  Resolved: {
    gradient: "linear-gradient(135deg, #22c55e44, #1e293b, #06b6d444)",
    border: "#22c55e33",
    bar: "linear-gradient(90deg, transparent, #22c55e, transparent)",
    iconColor: "#22c55e",
    badgeBg: "#22c55e18",
    badgeText: "#4ade80",
    badgeBorder: "#22c55e44",
    label: " Resolved",
  },

  InProgress: {
    gradient: "linear-gradient(135deg, #3b82f644, #1e293b, #8b5cf644)",
    border: "#3b82f633",
    bar: "linear-gradient(90deg, transparent, #3b82f6, transparent)",
    iconColor: "#60a5fa",
    badgeBg: "#3b82f618",
    badgeText: "#93c5fd",
    badgeBorder: "#3b82f633",
    label: " In Progress",
  },
};

const ComplainCard: React.FC<ComplaintProps> = ({
  id,
  description,
  username,
  userid,
  status,
  createdAt,
}) => {
  const cfg = statusConfig[status] ?? statusConfig["Pending"];

  const complainContext = useContext(ComplaintContext);
  const { deleteComplaints, updateComplaints } = complainContext!;

  const [open, setOpen] = useState(false);
  const [newState, setNewState] = useState(status);
  const [newDescription, setNewDescription] = useState(description);

 const handleUpdate = async () => {
  try {
    const payload = {
      id, description : newDescription, userName: username, userId:userid, state: newState, createdAt,
    };

    await updateComplaints(id, payload);

    setOpen(false);
  } catch (err) {
    console.error(err);
  }
};

  const userContext = useContext(UserContext);
  const { currUser } = userContext!;

  return (
    <div
      className="group relative overflow-hidden rounded-2xl p-[1px] transition-all duration-500 hover:scale-[1.02]"
      style={{ background: cfg.gradient }}
    >
      {/* Ambient glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${cfg.iconColor}18, transparent 70%)`,
        }}
      />

      {/* Card body */}
      <div
        className="relative rounded-2xl p-5 flex flex-col gap-4 h-full"
        style={{ background: "linear-gradient(145deg, #1a2436, #0f172a)" }}
      >
        {/* Top accent bar */}
        <div
          className="absolute top-0 left-6 right-6 h-[2px] rounded-b-full opacity-70"
          style={{ background: cfg.bar }}
        />

        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {/* Icon bubble */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: cfg.badgeBg,
                border: `1px solid ${cfg.border}`,
              }}
            >
              <AlertCircle size={17} style={{ color: cfg.iconColor }} />
            </div>

            <div>
              <p className="text-[10px] font-medium tracking-widest uppercase text-slate-500">
                Complaint
              </p>
              <h3 className="text-white font-bold text-base leading-tight">
                #{String(id).padStart(4, "0")}
              </h3>
            </div>
          </div>

          {/* Status badge */}
          <span
            className="text-[11px] font-semibold px-3 py-1 rounded-full tracking-wide shrink-0"
            style={{
              background: cfg.badgeBg,
              color: cfg.badgeText,
              border: `1px solid ${cfg.badgeBorder}`,
            }}
          >
            {cfg.label}
          </span>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-700/50" />

        {/* Description */}
        <p className="text-slate-300 text-sm leading-relaxed flex-1 line-clamp-3">
          {description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center border border-slate-600">
              <User size={13} className="text-slate-300" />
            </div>
            <span className="text-sm font-medium text-slate-300 text-white">
              {username}
            </span>
          </div>

          {createdAt && (
            <span className="text-[11px] text-slate-500 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
              {createdAt}
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-700/50" />

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          {currUser?.id === userid || currUser?.role=="Admin" ? (
            <>
              <button
                onClick={() => setOpen(true)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-95"
                style={{
                  background: "#3b82f618",
                  color: "#60a5fa",
                  border: "1px solid #3b82f633",
                }}
              >
                <Pencil size={13} />
                Edit
              </button>

              <button
                onClick={() => deleteComplaints(id)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-95"
                style={{
                  background: "#ef444418",
                  color: "#f87171",
                  border: "1px solid #ef444433",
                }}
              >
                <Trash2 size={13} />
                Delete
              </button>
            </>
          ) : null}
        </div>
      </div>

    {open && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-[350px] shadow-xl">
      <h2 className="text-lg font-semibold mb-4 text-white">
        Update Complaint
      </h2>

     
      <textarea
        value={newDescription}
        onChange={(e) => setNewDescription(e.target.value)}
        placeholder="Update it"
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white mb-3 outline-none focus:border-blue-500"
        rows={3}
      />

      {/* Status */}
      <select
        value={newState}
        onChange={(e) => setNewState(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-sm text-white"
      >
        <option value="Pending">Pending</option>
        <option value="InProgress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      {/* Buttons */}
      <div className="flex justify-end gap-2 mt-5">
        <button
          onClick={() => setOpen(false)}
          className="px-4 py-2 text-sm rounded-lg bg-slate-700 text-slate-300"
        >
          Cancel
        </button>

        <button
          onClick={handleUpdate}
          className="px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-700"
        >
          Update
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default ComplainCard;
