import React, { useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Oval } from "react-loader-spinner";
import { useState } from "react";
import { UserContext } from "../Context/UserContext";

type FormValues = {
  
  name: string;
  email: string;
  phone: string;
  password: string;
  class: string;
  joinDate: string;
  salary: number;
  role: string;
};

const AddTeacher: React.FC = () => {
  const navigate = useNavigate();

  const userContext = useContext(UserContext);
  const { createUser } = userContext!;
  console.log(createUser);
  const [loader, setLoader] = useState(false);

  const formik = useFormik<FormValues>({
    initialValues: {
      
      name: "",
      email: "",
      phone: "",
      password: "",
      class: "",
      joinDate: "",
      salary: 0,
      role: "Teacher",
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone is required"),
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
      class: Yup.string().required("Class is required"),
      joinDate: Yup.string().required("Join date is required"),
      salary: Yup.number()
        .min(1, "Salary must be greater than 0")
        .required("Salary is required"),
    }),

    onSubmit: async (values, { resetForm }) => {
      try {
        setLoader(true);
        await createUser(values);

        toast.success("Teacher Added ");
        navigate("/admin");

        resetForm();
      } catch (err) {
        console.error(err);
        toast.error("Failed ");
      } finally {
        setLoader(true);
      }
    },
  });

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-slate-800 p-8 rounded-2xl w-[400px] border border-slate-700 shadow-lg">
        <h2 className="text-2xl font-bold text-white text-center mb-6">
          Add Teacher
        </h2>

        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
            className="p-3 rounded bg-slate-900 text-white border border-slate-600"
          />
          {formik.touched.name && formik.errors.name && (
            <p className="text-red-400 text-sm">{formik.errors.name}</p>
          )}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className="p-3 rounded bg-slate-900 text-white border border-slate-600"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-400 text-sm">{formik.errors.email}</p>
          )}

          {/* Phone */}
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phone}
            className="p-3 rounded bg-slate-900 text-white border border-slate-600"
          />
          {formik.touched.phone && formik.errors.phone && (
            <p className="text-red-400 text-sm">{formik.errors.phone}</p>
          )}

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            className="p-3 rounded bg-slate-900 text-white border border-slate-600"
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-400 text-sm">{formik.errors.password}</p>
          )}

          {/* Class */}
          <input
            type="text"
            name="class"
            placeholder="Class"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.class}
            className="p-3 rounded bg-slate-900 text-white border border-slate-600"
          />
          {formik.touched.class && formik.errors.class && (
            <p className="text-red-400 text-sm">{formik.errors.class}</p>
          )}

          {/* Join Date */}
          <input
            type="date"
            name="joinDate"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.joinDate}
            className="p-3 rounded bg-slate-900 text-white border border-slate-600"
          />
          {formik.touched.joinDate && formik.errors.joinDate && (
            <p className="error">{formik.errors.joinDate}</p>
          )}

          {/* Salary */}
          <input
            type="number"
            name="salary"
            placeholder="Salary"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.salary}
            className="p-3 rounded bg-slate-900 text-white border border-slate-600"
          />
          {formik.touched.salary && formik.errors.salary && (
            <p className="text-red-400 text-sm">{formik.errors.salary}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded font-bold flex gap-3 justify-center"
          >
            Add Teacher
            {loader ? (
              <Oval
                visible={true}
                height="30"
                width="30"
                color="#4fa94d"
                ariaLabel="oval-loading"
                wrapperStyle={{}}
                wrapperClass=""
              />
            ) : null}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTeacher;
