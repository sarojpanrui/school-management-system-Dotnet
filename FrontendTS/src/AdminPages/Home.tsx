import React from "react";
import Tags from "../Components/Tags";
import { useState, useEffect } from "react";
import LoginCard from "../Components/LoginCard";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState<string>("");
  const [description, setDes] = useState<string>("");
  const [img, setImg] = useState<React.ReactNode>();

  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 500);
  }, []);

  const handleClick = (
    selectedRole: string,
    description: string,
    img: React.ReactNode,
  ) => {
    setRole(selectedRole);
    setIsOpen(true);
    setDes(description);
    setImg(img);
  };

  return (
    <div className="b bg-slate-900 h-full border min-h-screen">
      {/* Navbar */}
      <div className="bg-slate-900 text-white  px-6 py-3 flex items-center justify-between border-b border-slate-700 sm:flex gap-3">
        {/* Logo + Name */}
        <div className="flex items-center gap-3 ">
          {/* Logo */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-indigo-400"
          >
            <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
            <path d="M22 10v6" />
            <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
          </svg>

          {/* App Name */}
          <h1 className="text-2xl font-bold text-white">EduManager</h1>
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-4 ">
          <button className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-700 transition font-bold">
            Help Center
          </button>
        </div>
      </div>
      {/* welcome sction */}
      <div className="d flex-row text-white h-50 ">
        <p className="flex justify-center text-4xl font-bold mt-15 ">
          Welcome to Academix Potal
        </p>
        <p className="flex justify-center mt-2 font-bold opacity-50 sm:flex ">
          Select your role to continue your secure session
        </p>
      </div>

      <div
        className={`h-20 w-full flex gap-10 justify-center transition-all duration-3000 
  ${show ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
      >
        {" "}
        <Tags
          title="Admin"
          image={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-book-open-check"
            >
              <path d="M12 21V7" />
              <path d="m16 12 2 2 4-4" />
              <path d="M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3" />
            </svg>
          }
          onClick={() =>
            handleClick(
              "Admin",
              "Full control over system users and settings manage all",
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="200"
                height="200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-book-open-check"
              >
                <path d="M12 21V7" />
                <path d="m16 12 2 2 4-4" />
                <path d="M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3" />
              </svg>,
            )
          }
        />
        <Tags
          title="Teacher"
          onClick={() =>
            handleClick(
              "Teacher",
              "Handle classes, subjects and student interactions.",
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="200"
                height="200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-graduation-cap-icon lucide-graduation-cap"
              >
                <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                <path d="M22 10v6" />
                <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
              </svg>,
            )
          }
          image={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-graduation-cap-icon lucide-graduation-cap"
            >
              <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
              <path d="M22 10v6" />
              <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
            </svg>
          }
        />
        <Tags
          title="Student"
          onClick={() =>
            handleClick(
              "Student",
              "Manage student records, attendance and performance",
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="200"
                height="200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-notebook-pen-icon lucide-notebook-pen"
              >
                <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
                <path d="M2 6h4" />
                <path d="M2 10h4" />
                <path d="M2 14h4" />
                <path d="M2 18h4" />
                <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
              </svg>,
            )
          }
          image={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-notebook-pen-icon lucide-notebook-pen"
            >
              <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
              <path d="M2 6h4" />
              <path d="M2 10h4" />
              <path d="M2 14h4" />
              <path d="M2 18h4" />
              <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
            </svg>
          }
        />
      </div>
      <LoginCard
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={role}
        description={description}
        image={img}
      />
      <div className=" mt-50 justify-center text-gray-400">
        <p className="text text-xl flex justify-center font-bold">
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
            className="lucide lucide-copyright-icon lucide-copyright "
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M14.83 14.83a4 4 0 1 1 0-5.66" />
          </svg>
          2026 EduManger system all right reserved
        </p>

        <p className="text text-xl  flex justify-center font-bold ">
          Privacy policy . Terms and Service
        </p>
      </div>
    </div>
  );
};

export default Home;
