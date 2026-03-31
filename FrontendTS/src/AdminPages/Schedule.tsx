import React, { useContext, useState } from "react";
import Sidebar from "../Components/Sideber";
import { ScheduleContext } from "../Context/ScheduleContext";
import { UserContext } from "../Context/UserContext";
import Swal from "sweetalert2";

type CreateSchedule = {
  day: string;
  startTime: string;
  endTime: string;
  teacherId: number;
  teacherName: string;
  subject: string;
  std: string;
  section: string;
};

const Schedule = () => {
  const scheduleContext = useContext(ScheduleContext);
  const userContext = useContext(UserContext);

  const { schedule, loader, createSchedule, updateSchedule, deleteSchedule } =
    scheduleContext!;
  const { users } = userContext!;

  const [selectedDay, setSelectedDay] = useState("");
  const [selectedStd, setSelectedStd] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  // Filter teachers
  const teachers = users.filter((user: any) => user.role === "Teacher");

  // Form state
  const [formData, setFormData] = useState<CreateSchedule>({
    day: "",
    startTime: "",
    endTime: "",
    teacherName: "",
    teacherId: 0,
    subject: "",
    std: "",
    section: "",
  });

  // Unique values
  const days = Array.from(new Set(schedule.map((item) => item.day)));
  const stds = Array.from(
    new Set(schedule.map((item) => `${item.std}-${item.section}`)),
  );

  // Filter
  const filteredSchedule = schedule.filter((item) => {
    const cls = `${item.std}-${item.section}`;
    return (
      (selectedDay ? item.day === selectedDay : true) &&
      (selectedStd ? cls === selectedStd : true)
    );
  });

  // Submit (Add / Edit)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isEdit && editId !== null) {
      updateSchedule(editId, formData);
    } else {
      createSchedule(formData);
    }

    resetForm();
  };

  const resetForm = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditId(null);

    setFormData({
      day: "",
      startTime: "",
      endTime: "",
      teacherName: "",
      teacherId: 0,
      subject: "",
      std: "",
      section: "",
    });
  };

  // Edit
  const handleEdit = (item: any) => {
    setFormData({
      day: item.day,
      startTime: item.startTime,
      endTime: item.endTime,
      teacherName: item.teacherName,
      teacherId: item.teacherId,
      subject: item.subject,
      std: item.std,
      section: item.section,
    });

    setEditId(item.id);
    setIsEdit(true);
    setShowModal(true);
  };

  

const handleDelete = async (id: number) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
  });

  if (result.isConfirmed) {
    await deleteSchedule(id);

    Swal.fire({
      title: "Deleted!",
      text: "Class deleted successfully.",
      icon: "success",
    });
  }
};

  if (loader) return <div className="text-white p-5">Loading...</div>;

  return (
    <div className="flex bg-slate-900 min-h-screen text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold">Schedule</h1>

          <button
            onClick={() => setShowModal(true)}
            className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg"
          >
            + Add Class
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            className="p-2 rounded bg-slate-800"
          >
            <option value="">All Days</option>
            {days.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>

          <select
            value={selectedStd}
            onChange={(e) => setSelectedStd(e.target.value)}
            className="p-2 rounded bg-slate-800"
          >
            <option value="">All Classes</option>
            {stds.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="mt-5 rounded-lg border border-slate-700 overflow-hidden">
          <div className="max-h-[500px] overflow-y-auto scrollbar-hide">
            <table className="w-full text-center">
              <thead className="bg-slate-800 sticky top-0 z-10">
                <tr>
                  <th className="p-3">Day</th>
                  <th className="p-3">Class</th>
                  <th className="p-3">Start</th>
                  <th className="p-3">End</th>
                  <th className="p-3">Teacher</th>
                  <th className="p-3">Subject</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredSchedule.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-700 hover:bg-slate-800"
                  >
                    <td className="p-3">{item.day}</td>
                    <td className="p-3">
                      {item.std}-{item.section}
                    </td>
                    <td className="p-3">{item.startTime}</td>
                    <td className="p-3">{item.endTime}</td>
                    <td className="p-3">{item.teacherName}</td>
                    <td className="p-3">{item.subject}</td>

                    <td className="p-3 flex gap-2 justify-center">
                      <button
                        onClick={() => handleEdit(item)}
                        className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredSchedule.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-gray-400 p-4">
                      No schedule found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-slate-800 p-6 rounded-xl w-[400px]">
              <h2 className="text-xl mb-4">
                {isEdit ? "Edit Class" : "Add Class"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Day */}
                <select
                  value={formData.day}
                  onChange={(e) =>
                    setFormData({ ...formData, day: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-700"
                  required
                >
                  <option value="">Select Day</option>
                  {[
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>

                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) =>
                    setFormData({ ...formData, startTime: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-700"
                  required
                />

                <input
                  type="time"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData({ ...formData, endTime: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-700"
                  required
                />

                {/* Teacher */}
                <select
                  value={formData.teacherId}
                  onChange={(e) => {
                    const t = teachers.find(
                      (x: any) => x.id === Number(e.target.value),
                    );
                    if (t) {
                      setFormData({
                        ...formData,
                        teacherId: t.id,
                        teacherName: t.name,
                      });
                    }
                  }}
                  className="w-full p-2 rounded bg-slate-700"
                  required
                >
                  <option value="">Select Teacher</option>
                  {teachers.map((t: any) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-700"
                  required
                />

                {/* Std Dropdown */}
                <select
                  value={formData.std}
                  onChange={(e) =>
                    setFormData({ ...formData, std: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-700"
                  required
                >
                  <option value="">Select Class</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((c) => (
                    <option key={c} value={c}>
                      Class {c}
                    </option>
                  ))}
                </select>

                {/* Section Dropdown */}
                <select
                  value={formData.section}
                  onChange={(e) =>
                    setFormData({ ...formData, section: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-700"
                  required
                >
                  <option value="">Select Section</option>
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                </select>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-red-500 px-3 py-1 rounded"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="bg-green-600 px-3 py-1 rounded"
                  >
                    {isEdit ? "Update" : "Add"}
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

export default Schedule;
