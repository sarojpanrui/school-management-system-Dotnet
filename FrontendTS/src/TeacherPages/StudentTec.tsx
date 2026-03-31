// pages/Student.tsx
import React, { useContext, useState } from "react";
import { RotatingLines } from "react-loader-spinner";
import Swal from "sweetalert2";
import { UserContext } from "../Context/UserContext";

import TeacherSideber from "../Components/TeacherSideber";
import { useEffect } from "react";

type StudentType = {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  class: string;
  joinDate: string;
  role: string;
};

const StudentTec: React.FC = () => {
  const userContext = useContext(UserContext);
  const { users, loader, deleteUser, updateUser,currUser } = userContext!;

 console.log(currUser);
  const students = users.filter((u) => u.role.toLowerCase() === "student" && u.class===currUser?.class);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<StudentType | null>(
    null,
  );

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
        await deleteUser(id);
        Swal.fire("Deleted!", "Student has been deleted.", "success");
      } catch (err) {
        Swal.fire("Error!", "Failed to delete student.", "error");
      }
    }
  };

  const handleUpdate = (student: StudentType) => {
    setSelectedStudent(student);
    setIsOpen(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedStudent) return;
    setSelectedStudent({ ...selectedStudent, [e.target.name]: e.target.value });
  };

  const handleSubmitUpdate = async () => {
    if (!selectedStudent) return;
    try {
      setIsOpen(false);
      await updateUser(selectedStudent.id, selectedStudent as any);

      Swal.fire("Updated!", "Student updated successfully.", "success");
    } catch (err) {
      Swal.fire("Error!", "Update failed.", "error");
    }
  };

  return (
    <div className=" bg-slate-900  text-white flex gap-5">
      <div>
        <TeacherSideber />
      </div>

      <div className="flex-1 mt-5">
        <div className="flex justify-center">
          <div className="px-6 py-2 rounded-xl bg-slate-800/60 backdrop-blur-md border border-slate-700 shadow-md">
            <h2 className="text-xl font-semibold text-white tracking-wide">
              Student List
            </h2>
          </div>
        </div>

        {loader ? (
          <div className="flex justify-center mt-20">
            <RotatingLines
              visible={true}
              width="96"
              strokeWidth="5"
              animationDuration="0.75"
              ariaLabel="rotating-lines-loading"
            />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-700 mt-5">
            {/* ↓ This div gives rows a fixed height so the header stays sticky */}
            <div className="overflow-y-auto max-h-[600px]">
              <table className="w-full border-collapse">
                {/* ↓ sticky top-0 z-10 keeps the header pinned while rows scroll */}
                <thead className="bg-slate-800 sticky top-0 z-10">
                  <tr>
                    <th className="p-3 border border-slate-700 text-center">
                      Name
                    </th>
                    <th className="p-3 border border-slate-700 text-center">
                      Email
                    </th>
                    <th className="p-3 border border-slate-700 text-center">
                      Phone
                    </th>
                    <th className="p-3 border border-slate-700 text-center">
                      Class
                    </th>
                    <th className="p-3 border border-slate-700 text-center">
                      Join Date
                    </th>
                    {/* <th className="p-3 border border-slate-700 text-center">
                      Actions
                    </th> */}
                  </tr>
                </thead>

                <tbody>
                  {students.map((s) => (
                    <tr key={s.id} className="text-center hover:bg-slate-800">
                      <td className="p-3 border border-slate-700">{s.name}</td>
                      <td className="p-3 border border-slate-700">{s.email}</td>
                      <td className="p-3 border border-slate-700">{s.phone}</td>
                      <td className="p-3 border border-slate-700">{s.class}</td>
                      <td className="p-3 border border-slate-700">
                        {s.joinDate}
                      </td>
                      {/* <td className="p-3 border border-slate-700">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleUpdate(s)}
                            className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(s.id)}
                            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </div>
                      </td> */}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {isOpen && selectedStudent && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-slate-800 p-6 rounded-xl w-[400px] shadow-lg">
              <h2 className="text-xl font-bold mb-4">Update Student</h2>
              <div className="flex flex-col gap-3">
                <input
                  name="name"
                  value={selectedStudent.name}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600"
                  placeholder="Name"
                />
                <input
                  name="email"
                  value={selectedStudent.email}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600"
                  placeholder="Email"
                />
                <input
                  name="phone"
                  value={selectedStudent.phone}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600"
                  placeholder="Phone"
                />
                <input
                  name="class"
                  value={selectedStudent.class}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600"
                  placeholder="Class"
                />
                <input
                  name="joinDate"
                  value={selectedStudent.joinDate}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600"
                  placeholder="Join Date"
                />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-500 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitUpdate}
                  className="px-4 py-2 bg-indigo-600 rounded"
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentTec;
