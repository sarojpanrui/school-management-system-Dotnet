import React, { useState, useContext } from "react";
import { Bell, Pencil, Trash2, Eye, ChevronRight, User, X } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { NoticeContext } from "../Context/NoticeContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { UserContext } from "../Context/UserContext";

type NoticeProp = {
  id: number;
  createdAt: string;
  title: string;
  description: string;
  createdBy: string;
};

const NoticeCard = ({
  id,
  createdAt,
  title,
  description,
  createdBy,
}: NoticeProp) => {
  const navigate = useNavigate();
  const { deleteNotice, updateNotice, fetchNotice } =
    useContext(NoticeContext)!;

  const [open, setOpen] = useState(false);

  const userContext = useContext(UserContext);
  const { currUser } = userContext!;

  const validationSchema = Yup.object({
    title: Yup.string()
      .required("Title is required")
      .min(3, "Minimum 3 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(5, "Minimum 5 characters"),
  });

  const formik = useFormik({
    initialValues: { title, description },
    validationSchema,
    enableReinitialize: true, // keeps form in sync if props change
    onSubmit: async (values, { resetForm }) => {
      await updateNotice(id, { id, ...values, createdBy });
      await fetchNotice();
      resetForm();
      setOpen(false);
    },
  });

  const handleEdit = () => {
    formik.resetForm(); // reset to current prop values before opening
    setOpen(true);
  };

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await deleteNotice(id);
        Swal.fire("Deleted!", "Student has been deleted.", "success");
      } catch (err) {
        Swal.fire("Error!", "Failed to delete student.", "error");
      }
    }
  };

  const handleView = () => navigate(`/notices/${id}`);

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  return (
    <>
      <div
        className="group relative rounded-[20px] p-[1px] transition-all duration-300 hover:-translate-y-1"
        style={{
          background: "linear-gradient(135deg, #6366f122, #1e293b, #3b82f622)",
        }}
      >
        <div
          className="relative rounded-[19px] p-5 flex flex-col gap-3 overflow-hidden"
          style={{ background: "linear-gradient(145deg, #131d2e, #0c1424)" }}
        >
          {/* Top accent bar */}
          <div
            className="absolute top-0 left-6 right-6 h-[2px] rounded-b-full opacity-70"
            style={{
              background:
                "linear-gradient(90deg, transparent, #6366f1, transparent)",
            }}
          />

          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: "#6366f118",
                  border: "1px solid #6366f133",
                }}
              >
                <Bell size={16} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-[9px] font-medium tracking-widest uppercase text-slate-500">
                  Notice
                </p>
                <p className="text-sm font-bold text-slate-100">
                  #{String(id).padStart(3, "0")}
                </p>
              </div>
            </div>

            <span className="text-[10px] text-slate-500 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 shrink-0 whitespace-nowrap">
              {new Date(createdAt).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-[15px] font-bold text-slate-100 leading-snug">
            {title}
          </h2>

          {/* Description */}
          <p className="text-[13px] text-slate-400 leading-relaxed line-clamp-3">
            {description}
          </p>

          <div className="h-px bg-slate-700/40" />

          {/* Created by */}
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <User size={12} className="text-slate-600" />
            {createdBy}
          </div>

          <div className="h-px bg-slate-700/40" />

          {/* Actions */}
          <div className="flex items-center gap-2">
            {currUser?.role == "Admin" ? (
              <>
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04] active:scale-95"
                  style={{
                    background: "#3b82f618",
                    color: "#60a5fa",
                    border: "1px solid #3b82f633",
                  }}
                >
                  <Pencil size={12} /> Edit
                </button>

                <button
                  onClick={() => handleDelete(id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04] active:scale-95"
                  style={{
                    background: "#ef444418",
                    color: "#f87171",
                    border: "1px solid #ef444433",
                  }}
                >
                  <Trash2 size={12} /> Delete
                </button>

                <button
                  onClick={handleView}
                  className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04] active:scale-95"
                  style={{
                    background: "#6366f118",
                    color: "#a5b4fc",
                    border: "1px solid #6366f133",
                  }}
                >
                  <Eye size={12} /> View <ChevronRight size={12} />
                </button>
              </>
            ) : (
              <button
                onClick={handleView}
                className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04] active:scale-95"
                style={{
                  background: "#6366f118",
                  color: "#a5b4fc",
                  border: "1px solid #6366f133",
                }}
              >
                <Eye size={12} /> View <ChevronRight size={12} />
              </button>
            )}

            {/* <button
              onClick={handleEdit}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04] active:scale-95"
              style={{ background: "#3b82f618", color: "#60a5fa", border: "1px solid #3b82f633" }}
            >
              <Pencil size={12} /> Edit
            </button>

            <button
              onClick={()=>{handleDelete(id)}}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04] active:scale-95"
              style={{ background: "#ef444418", color: "#f87171", border: "1px solid #ef444433" }}
            >
              <Trash2 size={12} /> Delete
            </button>

            <button
              onClick={handleView}
              className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-[1.04] active:scale-95"
              style={{ background: "#6366f118", color: "#a5b4fc", border: "1px solid #6366f133" }}
            >
              <Eye size={12} /> View <ChevronRight size={12} />
            </button>
 */}
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{
            background: "rgba(0,0,0,0.72)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl p-[1px]"
            style={{
              background:
                "linear-gradient(135deg, #6366f133, #1e293b, #3b82f622)",
            }}
          >
            <div
              className="rounded-2xl p-7 flex flex-col gap-5"
              style={{
                background: "linear-gradient(145deg, #131d2e, #0d1520)",
              }}
            >
              {/* Modal top accent */}
              <div
                className="absolute top-0 left-10 right-10 h-[2px] rounded-b-full opacity-70"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #6366f1, transparent)",
                }}
              />

              {/* Modal header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{
                      background: "#6366f118",
                      border: "1px solid #6366f133",
                    }}
                  >
                    <Pencil size={15} className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-slate-500">
                      Editing
                    </p>
                    <h2 className="text-lg font-bold text-white leading-tight">
                      Update Notice
                    </h2>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-slate-700"
                  style={{ border: "1px solid #334155" }}
                >
                  <X size={14} className="text-slate-400" />
                </button>
              </div>

              <div className="h-px bg-slate-700/40" />

              {/* Form */}
              <form
                onSubmit={formik.handleSubmit}
                className="flex flex-col gap-4"
              >
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-medium tracking-widest uppercase text-slate-500">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Enter notice title"
                    className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all"
                    style={{
                      background: "#0f172a",
                      border:
                        formik.touched.title && formik.errors.title
                          ? "1px solid #ef4444"
                          : "1px solid #1e293b",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor = "#6366f1")
                    }
                    onBlurCapture={(e) =>
                      (e.currentTarget.style.borderColor = formik.errors.title
                        ? "#ef4444"
                        : "#1e293b")
                    }
                  />
                  {formik.touched.title && formik.errors.title && (
                    <p className="text-red-400 text-xs">
                      {formik.errors.title}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-medium tracking-widest uppercase text-slate-500">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Write the notice content here..."
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 outline-none resize-none transition-all"
                    style={{
                      background: "#0f172a",
                      border:
                        formik.touched.description && formik.errors.description
                          ? "1px solid #ef4444"
                          : "1px solid #1e293b",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor = "#6366f1")
                    }
                    onBlurCapture={(e) =>
                      (e.currentTarget.style.borderColor = formik.errors
                        .description
                        ? "#ef4444"
                        : "#1e293b")
                    }
                  />
                  {formik.touched.description && formik.errors.description && (
                    <p className="text-red-400 text-xs">
                      {formik.errors.description}
                    </p>
                  )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
                    style={{ border: "1px solid #334155" }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-[1.02] active:scale-95"
                    style={{
                      background: "linear-gradient(135deg, #6366f1, #3b82f6)",
                      boxShadow: "0 4px 16px #6366f130",
                    }}
                  >
                    <Pencil size={13} /> Update Notice
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NoticeCard;
