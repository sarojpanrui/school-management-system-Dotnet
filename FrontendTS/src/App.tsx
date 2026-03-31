import React from "react";
import { Route, Router, Routes } from "react-router-dom";
import Home from "./AdminPages/Home";
import Login from "./Auth/Login";
import Admin from "./Dashboard/Admin";
import AddStudent from "./AdminPages/AddStudent";
import Student from "./AdminPages/Student";
import Teacher from "./AdminPages/Teacher";
import AddTeacher from "./AdminPages/AddTeacher";
import Notice from "./AdminPages/Notice";
import NoticeView from "./AdminPages/NoticeView";
import Complain from "./AdminPages/Complain";
import StudentDashboard from "./Dashboard/StudentDashboard";
import TeacherDashboard from "./Dashboard/TeacherDashboard";
import Profile from "./Components/Profile";
import Schedule from "./AdminPages/Schedule";
import StudentTec from "./TeacherPages/StudentTec";
import ScheduleTec from "./TeacherPages/ScheduleTec";
import StudentSchedule from "./StudentPages/StudentSchedule";
import Chart from "./Components/Chart";

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Home />} />

      <Route path="/admin" element={<Admin />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/teacher" element={<TeacherDashboard />} />

      <Route path="/addstudent" element={<AddStudent />} />
      <Route path="/students" element={<Student />} />
      <Route path="/teachers" element={<Teacher />} />
      <Route path="/addteacher" element={<AddTeacher />} />
      <Route path="/notices" element={<Notice />} />
      <Route path="/notices/:id" element={<NoticeView />} />
      <Route path="/complaints" element={<Complain />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/schedule" element={<Schedule />} />

      <Route path="/teacher/students" element={<StudentTec />} />
      <Route path="/teacher/schedule" element={<ScheduleTec />} />

      <Route path="/student/schedule" element={<StudentSchedule />} />
      <Route path="/chart" element={<Chart/>} />

    </Routes>
  );
};

export default App;
