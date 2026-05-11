import React, { useEffect, useState } from "react";
import { Formik } from "formik";
import axios from "axios";
import {
  TrashIcon,
  PencilSquareIcon,
  PlusIcon,
  UserGroupIcon,
  AcademicCapIcon,
  PhoneIcon,
  EnvelopeIcon,
  XMarkIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

export default function Student() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);
  const [view, setview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setpage] = useState(1);
  const [totalpages, settotalpage] = useState(1);

  // FETCH ALL DATA
  const fetchAll = async () => {
    setLoading(true);
    try {
      const [s, c, t] = await Promise.all([
        axios.get("http://localhost:5000/api/students", {
          params: {
            page,
            limit: 2,
          },
          withCredentials: true,
        }),
        axios.get("http://localhost:5000/api/courses", {
          withCredentials: true,
        }),
        axios.get("http://localhost:5000/api/teachers", {
          withCredentials: true,
        }),
      ]);

      setStudents(s?.data?.students || []);
      settotalpage(s.data.totalpages);
      setCourses(c?.data?.course || c?.data?.courses || []);
      setTeachers(t?.data?.teachers || []);
    } catch (err) {
      console.error("Fetch error:", err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [page]);

  // DELETE STUDENT
  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`, {
      withCredentials: true,
    });
    fetchAll();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-4 md:p-8">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Student Dashboard</h1>
          <p className="text-slate-500">Manage students, courses & teachers</p>
        </div>

        <button
          onClick={() => {
            setEdit(null);
            setOpen(true);
          }}
          className="bg-indigo-600 text-white px-5 py-2 rounded-xl flex items-center gap-2"
        >
          <PlusIcon className="h-5 w-5" />
          Add Student
        </button>
      </div>

      {/* STATS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow border flex items-center gap-4">
          <UserGroupIcon className="h-6 w-6 text-indigo-600" />
          <div>
            <p className="text-sm text-slate-500">Total Students</p>
            <p className="text-2xl font-bold">{students.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow border flex items-center gap-4">
          <AcademicCapIcon className="h-6 w-6 text-green-600" />
          <div>
            <p className="text-sm text-slate-500">Total Courses</p>
            <p className="text-2xl font-bold">{courses.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow border flex items-center gap-4">
          <AcademicCapIcon className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-slate-500">Total Teachers</p>
            <p className="text-2xl font-bold">{teachers.length}</p>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-4">Student</th>
              <th>Course</th>
              <th>Teacher</th>
              <th>Contact</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="p-10 text-center">
                  Loading...
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <motion.tr
                  key={s._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b hover:bg-slate-50"
                >
                  <td className="p-4 flex items-center gap-3">
                    <div className="h-10 w-10 bg-indigo-500 text-white flex items-center justify-center rounded-full">
                      {s?.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold">{s?.name}</p>
                      <p className="text-xs text-slate-400">
                        {s?._id?.slice(-6)}
                      </p>
                    </div>
                  </td>

                  <td className="p-4">{s?.course?.name || "No Course"}</td>

                  <td className="p-4">{s?.teacher?.name || "No Teacher"}</td>

                  <td className="p-4 text-sm">
                    <div className="flex items-center gap-2">
                      <PhoneIcon className="h-4 w-4" />
                      {s?.mobile}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <EnvelopeIcon className="h-4 w-4" />
                      {s?.email}
                    </div>
                  </td>
                  <td>
                    <div className="flex justify-center gap-10">
                      <button
                        onClick={() => setview(s)}
                        className="text-blue-500"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          setEdit(s);
                          setOpen(true);
                        }}
                        className="text-indigo-600"
                      >
                        <PencilSquareIcon className="h-5 w-5" />
                      </button>

                      <button
                        onClick={() => deleteStudent(s._id)}
                        className="text-red-600"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          disabled={page === 1}
          onClick={() => setpage(page - 1)}
          className={`px-5 py-2 rounded-xl font-medium transition
      ${
        page === 1
          ? "bg-slate-200 text-slate-400 cursor-not-allowed"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
      }`}
        >
          ← Prev
        </button>

        <div className="bg-white shadow px-5 py-2 rounded-xl border">
          <span className="font-semibold text-slate-700">
            Page {page} of {totalpages}
          </span>
        </div>

        <button
          disabled={page === totalpages}
          onClick={() => setpage(page + 1)}
          className={`px-5 py-2 rounded-xl font-medium transition
      ${
        page === totalpages
          ? "bg-slate-200 text-slate-400 cursor-not-allowed"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
      }`}
        >
          Next →
        </button>
      </div>
      {view && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6">
            <div className="flex justify-between mb-4">
              <h2 className=" text-xl font-bold">Student Details</h2>
              <button onClick={() => setview(null)}>
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-3">
              <p>
                <b>Name</b>
                {view.name}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
            <motion.div className="bg-white w-full max-w-lg rounded-2xl shadow-xl">
              {/* HEADER WITH BACK BUTTON ADDED */}
              <div className="p-4 border-b flex justify-between items-center">
                <button
                  onClick={() => setOpen(false)}
                  className="text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg"
                >
                  ← Back
                </button>

                <h2 className="font-bold">
                  {edit ? "Edit Student" : "Add Student"}
                </h2>

                <button onClick={() => setOpen(false)}>
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* FORM */}
              <Formik
                initialValues={{
                  name: edit?.name || "",
                  course: edit?.course?._id || "",
                  teacher: edit?.teacher?._id || "",
                  email: edit?.email || "",
                  mobile: edit?.mobile || "",
                }}
                enableReinitialize
                onSubmit={async (values) => {
                  if (edit) {
                    await axios.put(
                      `http://localhost:5000/api/students/${edit._id}`,
                      values,
                      { withCredentials: true }
                    );
                  } else {
                    await axios.post(
                      "http://localhost:5000/api/students",
                      values,
                      { withCredentials: true }
                    );
                  }

                  setOpen(false);
                  setEdit(null);
                  fetchAll();
                }}
              >
                {({ handleChange, handleSubmit, values }) => (
                  <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <input
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Name"
                      className="w-full border p-3 rounded-xl"
                    />

                    <select
                      name="course"
                      value={values.course}
                      onChange={handleChange}
                      className="w-full border p-3 rounded-xl"
                    >
                      <option value="">Select Course</option>
                      {courses.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                    </select>

                    <select
                      name="teacher"
                      value={values.teacher}
                      onChange={handleChange}
                      className="w-full border p-3 rounded-xl"
                    >
                      <option value="">Select Teacher</option>
                      {teachers.map((t) => (
                        <option key={t._id} value={t._id}>
                          {t.name}
                        </option>
                      ))}
                    </select>

                    <input
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder="Email"
                      className="w-full border p-3 rounded-xl"
                    />

                    <input
                      name="mobile"
                      value={values.mobile}
                      onChange={handleChange}
                      placeholder="Mobile"
                      className="w-full border p-3 rounded-xl"
                    />

                    <button className="w-full bg-indigo-600 text-white py-3 rounded-xl">
                      {edit ? "Update" : "Create"}
                    </button>
                  </form>
                )}
              </Formik>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
