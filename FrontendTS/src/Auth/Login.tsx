import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";
import { Oval } from "react-loader-spinner";

type LoginFormValue = {
  email: string;
  password: string;
};

type DecodedToken = {
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier": string;
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name": string;
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress": string;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string;
};

const Login = () => {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);

  const formik = useFormik<LoginFormValue>({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        setLoader(true);

        const res = await axios.post<{ token: string }>(
          "https://localhost:7167/api/Auth/login",
          values
        );

        toast.success("Login Successfully");

        // Save token
        localStorage.setItem("token", res.data.token);

        // Decode token
        const decoded = jwtDecode<DecodedToken>(res.data.token);

        const user = {
          id: decoded[
            "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
          ],
          name:
            decoded[
              "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"
            ],
          email:
            decoded[
              "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
            ],
          role:
            decoded[
              "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
            ],
        };

        localStorage.setItem("user", JSON.stringify(user));

        // Role-based navigation
        if (user.role === "Admin") {
          navigate("/admin");
        } else if (user.role === "Teacher") {
          navigate("/teacher");
        } else {
          navigate("/student");
        }
      } catch (err) {
        console.error(err);
        toast.error("Login Failed");
      } finally {
        setLoader(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black flex items-center justify-center px-4">
      
      {/* Main Container */}
      <div className="w-full max-w-5xl flex flex-col md:flex-row border border-white/20 rounded-2xl bg-white/5 backdrop-blur-md overflow-hidden">
        
        {/* Left Image */}
        <div className="hidden md:block md:w-1/2 p-2">
          <div
            className="h-full rounded-xl bg-cover bg-center"
            style={{ backgroundImage: "url('/bg.jpg')" }}
          ></div>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-6 flex items-center">
          <form
            onSubmit={formik.handleSubmit}
            className="w-full flex flex-col gap-6"
          >
            {/* Title */}
            <h2 className="text-2xl md:text-4xl font-bold text-white text-center">
              Login
            </h2>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full p-3 rounded bg-slate-800 text-white border border-gray-600 focus:outline-none focus:border-indigo-500"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full p-3 rounded bg-slate-800 text-white border border-gray-600 focus:outline-none focus:border-indigo-500"
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* Options */}
            <div className="flex justify-between items-center text-sm text-gray-400">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="hover:text-indigo-400"
              >
                Forgot?
              </button>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loader}
              className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded font-bold transition flex justify-center items-center gap-3"
            >
              {loader ? (
                <Oval height="20" width="20" color="#fff" />
              ) : (
                "Login"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;