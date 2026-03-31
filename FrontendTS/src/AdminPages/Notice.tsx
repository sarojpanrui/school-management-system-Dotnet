import React, { useEffect, useContext, useState } from "react";
import { NoticeContext } from "../Context/NoticeContext";
import { ProgressBar } from "react-loader-spinner";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Sidebar from "../Components/Sideber";
import NoticeCrad from "../Components/NoticeCrad";
import { UserContext } from "../Context/UserContext";

type NoticeType = {
  id?: number;
  title: string;
  description: string;
  createdBy?: string;
  createdAt?: Date;
};

const Notice = () => {
  const navigate = useNavigate();

  const noticeContext = useContext(NoticeContext)!;
  const userContext = useContext(UserContext);

  const { currUser } = userContext!;

  const currentUser = localStorage.getItem("user");
  const usr = currentUser ? JSON.parse(currentUser) : null;

  const {
    notices,
    loader,
    fetchNotice,
    deleteNotice,
    createNotice,
    updateNotice,
  } = noticeContext;

  const [open, setOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  //  Validation
  const validationSchema = Yup.object({
    title: Yup.string()
      .required("Title is required")
      .min(3, "Minimum 3 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(5, "Minimum 5 characters"),
  });

  //  Formik
  const formik = useFormik({
    initialValues: {
      id: 0,
      title: "",
      description: "",
      createdBy: usr?.role || "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      const payload = {
        ...values,
        createdBy: usr?.role || "",
      };

      if (isEdit) {
        await updateNotice(values.id, payload);
      } else {
        await createNotice(payload);
      }

      resetForm();
      setOpen(false);
      fetchNotice();
    },
  });

  useEffect(() => {
    fetchNotice();
  }, []);

  //  Add
  const handleAdd = () => {
    formik.resetForm();
    setIsEdit(false);
    setOpen(true);
  };

  //  Edit
  const handleEdit = (notice: any) => {
    formik.setValues({
      id: notice.id,
      title: notice.title,
      description: notice.description,
      createdBy: notice.createdBy || usr?.role || "",
    });

    setIsEdit(true);
    setOpen(true);
  };

  const Noticeview = (id: number) => {
    navigate(`/notices/${id}`);
  };

  return (
    <div className=" bg-slate-900 text-gray-200  flex">
      {/* <div className="fixed">
        <Sidebar />
      </div> */}

      <div className="flex-1">
        {/* Header */}
        <div className="max-w-4xl mx-auto sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md flex justify-between items-center px-4 py-4 mb-6 border border-white/20 rounded-2xl mt-5">
          {currUser?.role == "Admin" ? (
            <h1 className="text-2xl md:text-3xl font-bold text-white ">
              Notice Board
            </h1>
          ) : (
            <h1 className="text-2xl md:text-3xl font-bold text-white flex justify-center">
              Notice Board
            </h1>
          )}

          {currUser?.role == "Admin" ? (
            <button
              onClick={handleAdd}
              className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg shadow text-sm md:text-base"
            >
              + Add Notice
            </button>
          ) : (
            <p></p>
          )}
        </div>

        {/* Loader */}
        {loader && (
          <div className="flex justify-center">
            <ProgressBar height="80" width="80" color="#6366f1" />
          </div>
        )}

        {/* Empty */}
        {!loader && notices.length === 0 && (
          <p className="text-center text-gray-500">No notices available</p>
        )}

        {/* Notice List */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...notices]
            .sort(
              (a: any, b: any) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
            )
            .map((notice: any) => (
              <NoticeCrad
                key={notice.id}
                id={notice.id}
                title={notice.title}
                description={notice.description}
                createdBy={notice.createdBy}
                createdAt={notice.createdAt}
              />
            ))}
        </div>

        {/* Modal */}
        {open && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl p-8 shadow-2xl animate-fadeIn">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {isEdit ? " Update Notice" : " Create Notice"}
                </h2>

                <button
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-800 transition"
                >
                  Close
                </button>
              </div>

              <form onSubmit={formik.handleSubmit}>
                {/* Title */}
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter notice title"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  {formik.touched.title && formik.errors.title && (
                    <p className="text-red-400 text-sm mt-1">
                      {formik.errors.title}
                    </p>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-sm text-gray-400 mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    placeholder="Write full notice content here..."
                    rows={6}
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                  {formik.touched.description && formik.errors.description && (
                    <p className="text-red-400 text-sm mt-1">
                      {formik.errors.description}
                    </p>
                  )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-800 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-lg text-white shadow-lg transition"
                  >
                    {isEdit ? "Update Notice" : "Create Notice"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notice;
