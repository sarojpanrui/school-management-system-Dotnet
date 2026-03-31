import { useContext, useEffect, useState } from "react";
import Sidebar from "../Components/Sideber";
import Navber from "../Components/Navber";
import { useNavigate } from "react-router-dom";

import NoticeTags from "../Components/NoticeTags";
import api from "../api/axios";
import { NoticeContext } from "../Context/NoticeContext";
import { ComplaintContext } from "../Context/ComplaintContext";

import { RotatingLines } from "react-loader-spinner";
import AdminComplainCard from "../Components/AdminComplainCard";
import MonthlyAdmissionChart from "../Components/Chart";

type StudentValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
  class: string;
  joinDate: string;
  role: string;
};

const Admin = () => {
  const navigate = useNavigate();

  const noticeContext = useContext(NoticeContext);
  const complainContext = useContext(ComplaintContext);

  const { complaints } = complainContext!;
  const { loader, notices } = noticeContext!;

  const [student, setStudent] = useState<StudentValues[]>([]);

  const totalStudents = student.filter((u) => u.role === "Student").length;
  const totalTeachers = student.filter((u) => u.role === "Teacher").length;

  useEffect(() => {
    const fetchData = async () => {
      var res = await api
        .get("/Users")
        .then((res) => {
          console.log(res.data.value);
          setStudent(res.data.value);
        })
        .catch((err: any) => {
          console.log(err);
        });
    };
    fetchData();
  }, []);

  const exportStudentData = async () => {
    window.open("https://localhost:7167/api/Users/export/students");
  };
  const exportTeacherData = async () => {
    window.open("https://localhost:7167/api/Users/export/teachers");
  };

  return (
    <div className="a flex bg-slate-900">
      <div className="border-2">
        <Sidebar />
      </div>

      <div className=" w-full flex-1 flex-col gap-5">
        <div className=" ">
          <Navber />
        </div>

        <div className=" h-[85%]  p-3">
          <div className="border border-white/20 rounded-xl bg-white/5 backdrop-blur-md h-[15%] w-full mt-1 mb-5 p-2 flex flex-wrap gap-8 justify-around">
            <button
              className="a p-2 bg-gray-500  font-bold text-white flex gap-2 justify-center h-full px-3
              rounded-2xl"
              onClick={() => exportStudentData()}
            >
              <div className="mt-4 flex gap-2">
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
                  className="lucide lucide-download-icon lucide-download"
                >
                  <path d="M12 15V3" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5" />
                </svg>
                <p>Export Student CSV</p>
              </div>
            </button>

            <button
              className="a p-1 bg-gray-500  font-bold text-white flex gap-2 justify-center h-full px-3 rounded-2xl"
              onClick={() => exportTeacherData()}
            >
              <div className="mt-5 flex gap-2 ">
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
                  className="lucide lucide-download-icon lucide-download"
                >
                  <path d="M12 15V3" />
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <path d="m7 10 5 5 5-5" />
                </svg>
                <p>Export Teacher CSV</p>
              </div>
            </button>

            <button
              className="a px-3 bg-blue-500 font-bold text-white flex h-full rounded-2xl"
              onClick={() => navigate("/addstudent")}
            >
              <div className=" flex gap-2 mt-6">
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
                  className="lucide lucide-plus-icon lucide-plus"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                Add Student
              </div>
            </button>

            <button
              className="a px-3 bg-blue-500  font-bold text-white flex gap-2 h-full rounded-2xl"
              onClick={() => navigate("/addteacher")}
            >
              <div className=" flex gap-2 mt-6">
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
                  className="lucide lucide-plus-icon lucide-plus"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                Add Teacher
              </div>
            </button>

            <button
              className="a px-3 bg-green-500  font-bold text-white flex gap-2 h-full rounded-2xl"
              onClick={() => navigate("/notices")}
            >
              <div className=" flex gap-2 mt-6">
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
                  className="lucide lucide-plus-icon lucide-plus"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                Add Notice
              </div>
            </button>

            <button className="a px-3 bg-green-500  font-bold text-white flex gap-2 h-full rounded-2xl">
              <div className=" flex gap-2 mt-6">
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
                  className="lucide lucide-eye-icon lucide-eye"
                >
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                view Stats
              </div>
            </button>
          </div>

          {/* notice + complaints */}

          <div className="flex h-[500px] w-full gap-5 ">


            {/* notice section */}
            <div className="h-[97%]  w-[50%] border border-white/20 rounded-xl bg-white/5 backdrop-blur-md  p-2 mt-3">

          
              <div className="flex justify-center">
                <div className="px-6 py-2 rounded-xl bg-slate-800/60 backdrop-blur-md border border-slate-700 shadow-md">
                  <h2 className="text-xl font-semibold text-white tracking-wide">
                    Notices
                  </h2>
                </div>
              </div>

              <div className="h-[85%] rounded flex flex-col gap-5 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] mt-3">
                {loader ? (
                  <p className="text-white text-center flex justify-center mt-30">
                    <RotatingLines
                      visible={true}
                      height="96"
                      width="96"
                      color="grey"
                      strokeWidth="5"
                      animationDuration="0.75"
                      ariaLabel="rotating-lines-loading"
                      wrapperStyle={{}}
                      wrapperClass=""
                    />
                  </p>
                ) : (
                  [...notices]
                    .sort(
                      (a: any, b: any) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime(),
                    )
                    .map((n) => (
                      <NoticeTags key={n.id} title={n.title} id={n.id!} />
                    ))
                )}
              </div>
            </div>

            <div className="w-full sm:w-[80%] lg:w-[60%] border border-white/20 rounded-2xl bg-white/5 backdrop-blur-md p-3 mt-3">
              <div className="grid grid-cols-2 gap-3 w-full">

               


                {/* Students Card */}
                <div className="group bg-gradient-to-br from-blue-950/60 to-gray-900 border border-blue-500/20 rounded-2xl p-4 sm:p-6 flex flex-col gap-2 shadow-lg hover:shadow-blue-500/10 hover:border-blue-400/40 hover:scale-[1.02] transition-all duration-300 cursor-default">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-400 group-hover:animate-pulse" />
                    <p className="text-gray-400 text-xs sm:text-sm tracking-wide">
                      Total Students
                    </p>
                  </div>
                  <p className="text-white text-2xl sm:text-3xl font-bold tabular-nums">
                    {totalStudents}
                  </p>
                  <p className="text-blue-400/60 text-xs hidden sm:block">
                    Enrolled this semester
                  </p>
                </div>

                {/* Teachers Card */}
                <div className="group bg-gradient-to-br from-emerald-950/60 to-gray-900 border border-emerald-500/20 rounded-2xl p-4 sm:p-6 flex flex-col gap-2 shadow-lg hover:shadow-emerald-500/10 hover:border-emerald-400/40 hover:scale-[1.02] transition-all duration-300 cursor-default">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 group-hover:animate-pulse" />
                    <p className="text-gray-400 text-xs sm:text-sm tracking-wide">
                      Total Teachers
                    </p>
                  </div>
                  <p className="text-white text-2xl sm:text-3xl font-bold tabular-nums">
                    {totalTeachers}
                  </p>
                  <p className="text-emerald-400/60 text-xs hidden sm:block">
                    Active faculty
                  </p>
                </div>
              </div>

              

              {/* complain section */}

              <div className="border border-white/20 h-[65%] w-full p-3 mt-5 rounded-2xl ">

                <div className="flex justify-center">
                  <div className="px-6 py-2 rounded-xl bg-slate-800/60 backdrop-blur-md border border-slate-700 shadow-md">
                    <h2 className="text-xl font-semibold text-white tracking-wide">
                      Complaints
                    </h2>
                  </div>
                </div>

                <div className="h-[85%] flex flex-col gap-5 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] mt-2 rounded-x">
                  {loader ? (
                    <p className="text-white text-center flex justify-center mt-30">
                      <RotatingLines
                        visible={true}
                        height="96"
                        width="96"
                        color="grey"
                        strokeWidth="5"
                        animationDuration="0.75"
                        ariaLabel="rotating-lines-loading"
                        wrapperStyle={{}}
                        wrapperClass=""
                      />
                    </p>
                  ) : (
                    [...complaints]
                      .sort(
                        (a: any, b: any) =>
                          new Date(b.createdAt).getTime() -
                          new Date(a.createdAt).getTime(),
                      )
                      .map((n) => (
                        <AdminComplainCard
                          key={n.id}
                          description={n.description}
                          id={n.id!}
                        />
                      ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
