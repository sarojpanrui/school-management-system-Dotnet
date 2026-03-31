import { useContext, useEffect, useState } from "react";
import Sidebar from "../Components/Sideber";
import Navber from "../Components/Navber";
import { useNavigate } from "react-router-dom";

import NoticeTags from "../Components/NoticeTags";
import api from "../api/axios";
import { NoticeContext } from "../Context/NoticeContext";
import { ComplaintContext } from "../Context/ComplaintContext";
import { UserContext } from "../Context/UserContext";

import { RotatingLines } from "react-loader-spinner";
import AdminComplainCard from "../Components/AdminComplainCard";
import TeacherSideber from "../Components/TeacherSideber";

type StudentValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
  class: string;
  joinDate: string;
  role: string;
};

const TeacherDashboard = () => {
  const navigate = useNavigate();

  const noticeContext = useContext(NoticeContext);
  const complainContext = useContext(ComplaintContext);
  const userContext=useContext(UserContext);

  const { complaints } = complainContext!;
  const { loader, notices } = noticeContext!;
  const{currUser} = userContext!;
 

  const [student, setStudent] = useState<StudentValues[]>([]);

  const totalStudents = student.filter((u) => u.role === "Student" && u.class===currUser?.class).length;
  console.log(totalStudents);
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
    <div className="a flex bg-slate-900 ">

      <div className="">
        <TeacherSideber />
      </div>

      <div className=" w-full flex flex-col gap-2">
        <div className=" ">
          <Navber />
        </div>

        <div className=" h-[85%]  p-3">
          <div className="h-[30%] border border-slate-700 rounded-2xl p-3 flex gap-7">


            <div className="border border-slate-700 h-full w-[23%] rounded-2xl flex justify-center p-2 flex-col gap-5">
              <p className="text-3xl font-bold text-white border border-slate-700 h-[30%]  rounded-2xl flex justify-center bg-indigo-600">
                Attendence
              </p>
              <p className="text-3xl font-bold text-white border border-slate-700 h-[50%] p-2 rounded-2xl flex justify-center bg-gray-950">
                90%
              </p>
            </div>

            <div className="border border-slate-700 h-full w-[23%] rounded-2xl flex justify-center p-2 flex-col gap-5">
              <p className="text-3xl font-bold text-white border border-slate-700 h-[30%]  rounded-2xl flex justify-center bg-indigo-600">
                Students
              </p>
              <p className="text-3xl font-bold text-white border border-slate-700 h-[50%] p-2 rounded-2xl flex justify-center bg-gray-950">
                {totalStudents}
              </p>
            </div>

            <div className="border border-slate-700 h-full w-[23%] rounded-2xl flex-col justify-center p-2 gap-5 flex">
              <p className="text-3xl font-bold text-white border border-slate-700 h-[30%]  rounded-2xl flex justify-center bg-indigo-600">
                Leave Taken
              </p>
               <p className="text-3xl font-bold text-white border border-slate-700 h-[50%] p-2 rounded-2xl flex justify-center bg-gray-950">
                5
              </p>

            </div>

            <div className="border border-slate-700 h-full w-[23%] rounded-2xl flex justify-center p-2 flex-col gap-5">
              <p className="text-3xl font-bold text-white border border-slate-700 h-[30%]  rounded-2xl flex justify-center bg-indigo-600">
                Notices
              </p>
               <p className="text-3xl font-bold text-white border border-slate-700 h-[50%] p-2 rounded-2xl flex justify-center bg-gray-950">
                {notices.length}
              </p>
            </div>






          </div>

          <div className="flex h-[65%] w-full gap-5 ">
            <div className="h-[97%]  w-[70%] border border-white/20 rounded-xl bg-white/5 backdrop-blur-md  p-2 mt-3 ">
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
              <div className="grid grid-cols-2 gap-3 w-full"></div>

              {/* complain section */}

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
  );
};

export default TeacherDashboard;
