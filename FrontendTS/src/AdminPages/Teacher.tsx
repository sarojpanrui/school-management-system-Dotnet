import React, { useContext, useState } from "react";
import Swal from "sweetalert2";
import { RotatingLines } from "react-loader-spinner";
import { UserContext } from "../Context/UserContext";
import Sidebar from "../Components/Sideber";

type TeacherType = {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  class: string;
  joinDate: string;
  salary: number;
  role: string;
};

const Teacher: React.FC = () => {
  const userContext = useContext(UserContext);
  const { users, loader, deleteUser, updateUser } = userContext!;

  const [isOpen, setIsOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherType | null>(
    null,
  );

  // Delete
  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This teacher will be deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete!",
    });

    if (result.isConfirmed) {
      try {
        await deleteUser(id);
        Swal.fire("Deleted!", "Teacher removed.", "success");
      } catch (err) {
        Swal.fire("Error!", "Delete failed.", "error");
      }
    }
  };

  // Open Modal
  const handleUpdate = (teacher: TeacherType) => {
    setSelectedTeacher(teacher);
    setIsOpen(true);
  };

  // Handle Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedTeacher) return;
    setSelectedTeacher({
      ...selectedTeacher,
      [e.target.name]:
        e.target.name === "salary" ? Number(e.target.value) : e.target.value,
    });
  };

  // Submit Update
  const handleSubmitUpdate = async () => {
    if (!selectedTeacher) return;
    try {
      setIsOpen(false);
      await updateUser(selectedTeacher.id, selectedTeacher);
      
      Swal.fire("Updated!", "Teacher updated successfully.", "success");
    } catch (err) {
      Swal.fire("Error!", "Update failed.", "error");
    }
  };

  return (
    <div className=" bg-slate-900  text-white flex gap-5">
      <div className="">
        <Sidebar />
      </div>

      <div className="flex-1 mt-5">
        <div className="flex justify-center">
          <div className="px-6 py-2 rounded-xl bg-slate-800/60 backdrop-blur-md border border-slate-700 shadow-md">
            <h2 className="text-xl font-semibold text-white tracking-wide">
              Teacher List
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
            {/* ↓ Fixed height container — rows scroll, header stays pinned */}
            <div className="overflow-y-auto max-h-[600px]">
              <table className="w-full border-collapse">
                {/* ↓ sticky top-0 z-10 keeps the header fixed while rows scroll */}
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
                      Salary
                    </th>
                    <th className="p-3 border border-slate-700 text-center">
                      Join Date
                    </th>
                    <th className="p-3 border border-slate-700 text-center">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {users
                    .filter((t) => t.role.toLowerCase() === "teacher")
                    .map((t) => (
                      <tr key={t.id} className="text-center hover:bg-slate-800">
                        <td className="p-3 border border-slate-700">
                          {t.name}
                        </td>
                        <td className="p-3 border border-slate-700">
                          {t.email}
                        </td>
                        <td className="p-3 border border-slate-700">
                          {t.phone}
                        </td>
                        <td className="p-3 border border-slate-700">
                          {t.class}
                        </td>
                        <td className="p-3 border border-slate-700">
                          ₹{t.salary}
                        </td>
                        <td className="p-3 border border-slate-700">
                          {t.joinDate}
                        </td>
                        <td className="p-3 border border-slate-700">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => handleUpdate(t)}
                              className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(t.id)}
                              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {isOpen && selectedTeacher && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl w-[420px] shadow-2xl border border-slate-700">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-2xl font-bold text-white">
                  Update Teacher
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-red-400 text-xl"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <input
                  name="name"
                  value={selectedTeacher.name}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
                  placeholder="Full Name"
                />
                <input
                  name="email"
                  value={selectedTeacher.email}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
                  placeholder="Email Address"
                />
                <input
                  name="phone"
                  value={selectedTeacher.phone}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
                  placeholder="Phone Number"
                />
                <input
                  name="class"
                  value={selectedTeacher.class}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
                  placeholder="Class"
                />
                <input
                  name="salary"
                  type="number"
                  value={selectedTeacher.salary}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
                  placeholder="Salary (₹)"
                />
                <input
                  name="joinDate"
                  type="date"
                  value={selectedTeacher.joinDate}
                  onChange={handleChange}
                  className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-600 hover:bg-slate-700 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitUpdate}
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition font-semibold shadow-md"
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

export default Teacher;
