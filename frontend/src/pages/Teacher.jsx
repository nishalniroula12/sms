import React, { useEffect, useState } from "react";
import { Formik } from "formik";
import axios from "axios";
import {
  TrashIcon,
  PencilSquareIcon,
  PlusIcon,
  AcademicCapIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

const Teacher = () => {
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);
  const [loading, setLoading] = useState(false);

  // PAGINATION
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);

  // FETCH COURSES
  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses", {
        params: {
          page,
          limit: 2,
        },
        withCredentials: true,
      });

      setCourses(res.data?.course || []);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH TEACHERS
  const fetchTeachers = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:5000/api/teachers",
        {
          params: {
            page,
            limit: 2,
          },
          withCredentials: true,
        }
      );

      setTeachers(res.data?.teachers || []);
      setTotalPage(res.data?.totalPage || 1);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // FETCH STUDENTS
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students", {
        withCredentials: true,
      });

      setStudents(res.data?.students || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchTeachers();
    fetchStudents();
  }, [page]);

  // DELETE TEACHER
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/teachers/${id}`, {
        withCredentials: true,
      });

      fetchTeachers();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-4 md:p-8">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-8 flex justify-between items-start">

        <div>
          <h1 className="text-3xl font-bold">Teacher Management</h1>

          <p className="text-slate-500">
            Manage teachers and their assigned courses
          </p>
        </div>

        <button
          onClick={() => {
            setEdit(null);
            setOpen(true);
          }}
          className="bg-indigo-600 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition"
        >
          <PlusIcon className="h-5 w-5" />
          Add Teacher
        </button>

      </div>

      {/* STATS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow border flex items-center gap-4">
          <UserGroupIcon className="h-6 w-6 text-indigo-600" />

          <div>
            <p className="text-sm text-slate-500">Teachers</p>
            <p className="text-2xl font-bold">{teachers.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow border flex items-center gap-4">
          <AcademicCapIcon className="h-6 w-6 text-green-600" />

          <div>
            <p className="text-sm text-slate-500">Courses</p>
            <p className="text-2xl font-bold">{courses.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow border flex items-center gap-4">
          <UserGroupIcon className="h-6 w-6 text-blue-600" />

          <div>
            <p className="text-sm text-slate-500">Students</p>
            <p className="text-2xl font-bold">{students.length}</p>
          </div>
        </div>

      </div>

      {/* TABLE */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow border overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-slate-50">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Course</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td colSpan="5" className="p-6 text-center">
                  Loading...
                </td>
              </tr>
            ) : teachers.length > 0 ? (
              teachers.map((t) => (
                <tr
                  key={t._id}
                  className="hover:bg-slate-50 border-t"
                >
                  <td className="p-4 font-semibold">{t.name}</td>

                  <td className="p-4">{t.email}</td>

                  <td className="p-4">{t.phone}</td>

                  <td className="p-4">
                    <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded">
                      {t.course?.name || "No Course"}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => {
                          setEdit(t);
                          setOpen(true);
                        }}
                        className="text-indigo-600 hover:text-indigo-800"
                      >
                        <PencilSquareIcon className="h-5 w-5" />
                      </button>

                      <button
                        onClick={() => handleDelete(t._id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-6 text-center text-slate-500"
                >
                  No Teachers Found
                </td>
              </tr>
            )}

          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex items-center justify-between p-4 border-t bg-slate-50">

          <button
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page === 1}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              page === 1
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            Prev
          </button>

          <div className="text-sm text-slate-600">
            Page {page} of {totalPage}
          </div>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page === totalPage}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              page === totalPage
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            Next
          </button>

        </div>

      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl">

            {/* MODAL HEADER */}
            <div className="p-4 border-b flex justify-between items-center">

              <button
                onClick={() => setOpen(false)}
                className="text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg"
              >
                ← Back
              </button>

              <h2 className="font-bold text-lg">
                {edit ? "Edit Teacher" : "Add Teacher"}
              </h2>

              <button onClick={() => setOpen(false)}>
                <XMarkIcon className="h-6 w-6" />
              </button>

            </div>

            {/* FORM */}
            <Formik
              initialValues={{
                name: edit?.name || "",
                email: edit?.email || "",
                phone: edit?.phone || "",
                course: edit?.course?._id || "",
              }}
              enableReinitialize
              onSubmit={async (values) => {
                try {
                  if (edit) {
                    await axios.put(
                      `http://localhost:5000/api/teachers/${edit._id}`,
                      values,
                      {
                        withCredentials: true,
                      }
                    );
                  } else {
                    await axios.post(
                      "http://localhost:5000/api/teachers",
                      values,
                      {
                        withCredentials: true,
                      }
                    );
                  }

                  setOpen(false);
                  setEdit(null);

                  fetchTeachers();
                } catch (error) {
                  console.log(error);
                }
              }}
            >
              {({ handleChange, handleSubmit, values }) => (
                <form
                  onSubmit={handleSubmit}
                  className="p-6 space-y-4"
                >

                  <input
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Teacher Name"
                    className="w-full border p-3 rounded-xl"
                  />

                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full border p-3 rounded-xl"
                  />

                  <input
                    type="number"
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="Phone"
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

                  <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
                    {edit ? "Update Teacher" : "Create Teacher"}
                  </button>

                </form>
              )}
            </Formik>

          </div>
        </div>
      )}

    </div>
  );
};

export default Teacher;