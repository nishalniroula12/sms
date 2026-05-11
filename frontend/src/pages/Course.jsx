import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  TrashIcon,
  PencilSquareIcon,
  PlusIcon,
  AcademicCapIcon,
  ClockIcon,
  CurrencyDollarIcon,
  XMarkIcon,
  EyeIcon, // ✅ ADDED
} from "@heroicons/react/24/outline";

export default function Course() {
  const [courses, setCourses] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);
  const [view, setView] = useState(null); // ✅ ADDED
  const [loading, setLoading] = useState(false);
  const [page, setpage] = useState(1);
  const [totalpage, settotalpage] = useState(1);

  const [form, setForm] = useState({
    name: "",
    description: "",
    fee: "",
    duration: "",
  });

  // FETCH
  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/courses", {
        params: {
          page,
          limit: 2,
        },
        withCredentials: true,
      });
      settotalpage(res.data.totalpages);
      setCourses(res.data?.course || res.data?.courses || []);
    } catch (err) {
      console.error(err);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [page]);

  // INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (edit) {
        await axios.put(`http://localhost:5000/api/courses/${edit._id}`, form, {
          withCredentials: true,
        });
      } else {
        await axios.post("http://localhost:5000/api/courses", form, {
          withCredentials: true,
        });
      }

      setOpen(false);
      setEdit(null);
      setForm({ name: "", description: "", fee: "", duration: "" });
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`, {
        withCredentials: true,
      });

      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-4 md:p-8">
      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold">Course Management</h1>
          <p className="text-slate-500">
            Manage all available courses and pricing
          </p>
        </div>

        <button
          onClick={() => {
            setOpen(true);
            setEdit(null);
            setForm({ name: "", description: "", fee: "", duration: "" });
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-semibold"
        >
          <PlusIcon className="h-5 w-5" />
          Add Course
        </button>
      </div>

      {/* STATS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <AcademicCapIcon className="h-6 w-6 text-indigo-600" />
          <div>
            <p className="text-sm text-slate-500">Total Courses</p>
            <p className="text-2xl font-bold">{courses.length}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <CurrencyDollarIcon className="h-6 w-6 text-green-600" />
          <div>
            <p className="text-sm text-slate-500">Avg Fee</p>
            <p className="text-2xl font-bold">
              {courses.length
                ? Math.round(
                    courses.reduce((a, b) => a + Number(b.fee || 0), 0) /
                      courses.length
                  )
                : 0}
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border flex items-center gap-4">
          <ClockIcon className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-slate-500">Active Courses</p>
            <p className="text-2xl font-bold">{courses.length}</p>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-4">Course</th>
              <th>Description</th>
              <th>Fee</th>
              <th>Duration</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td className="p-6 text-center" colSpan="5">
                  Loading...
                </td>
              </tr>
            ) : (
              courses.map((c) => (
                <tr key={c._id} className="hover:bg-slate-50">
                  <td className="p-4 font-semibold">{c.name}</td>
                  <td className="p-4 text-slate-600">{c.description}</td>

                  <td className="p-4">
                    <span className="bg-green-100 px-2 py-1 rounded text-sm">
                      {c.fee}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="bg-blue-100 px-2 py-1 rounded text-sm">
                      {c.duration}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      {/* VIEW BUTTON (ADDED) */}
                      <button
                        onClick={() => setView(c)}
                        className="text-blue-600"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </button>

                      <button
                        onClick={() => {
                          setEdit(c);
                          setForm(c);
                          setOpen(true);
                        }}
                        className="text-indigo-600"
                      >
                        <PencilSquareIcon className="h-5 w-5" />
                      </button>

                      <button
                        onClick={() => handleDelete(c._id)}
                        className="text-red-600"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
           
        </table>
        {!loading && courses.length === 0 && (
          <div className="p-10 text-center text-slate-500">
            No courses found
          </div>
        )}
      </div>
      <div className="flex justify-center items-center gap-4 py-6">
          <button
            disabled={page === 1}
            onClick={() => setpage(page - 1)}
            className="px-4 py-2 rounded-lg bg-slate-200 disabled:opacity-50"
          >
            Prev
          </button>

          <span className="font-semibold">
            Page {page} of {totalpage}
          </span>

          <button
            disabled={page === totalpage}
            onClick={() => setpage(page + 1)}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white disabled:opacity-50"
          >
            Next
          </button>
        </div>
       
      {/* VIEW MODAL (ADDED) */}
      {view && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6">
            <div className="flex justify-between mb-4">
              <h2 className="text-xl font-bold">Course Details</h2>

              <button onClick={() => setView(null)}>
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-3">
              <p>
                <b>Name:</b> {view.name}
              </p>
              <p>
                <b>Description:</b> {view.description}
              </p>
              <p>
                <b>Fee:</b> {view.fee}
              </p>
              <p>
                <b>Duration:</b> {view.duration}
              </p>
              <b>Image</b>
              <img
                className="flex items-center rounded-2xl  justify-center shadow-x1/30"
                src="data:image/jpeg;base64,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"
              />
            </div>

            <button
              onClick={() => setView(null)}
              className="mt-6 w-full bg-gray-800 text-white py-2 rounded-xl"
            >
              Back
            </button>
          </div>
        </div>
      )}

      {/* MODAL (ADD/EDIT - unchanged) */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b flex justify-between items-center">
              <button
                onClick={() => setOpen(false)}
                className="text-sm bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg"
              >
                Back=-r{" "}
              </button>
              <h2 className="font-bold text-lg">
                {edit ? "Edit Course" : "Add Course"}
              </h2>
              <button onClick={() => setOpen(false)}>
                <XMarkIcon className="h-6 w-6" />
              </button>
              Back
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Course Name"
                className="w-full border p-3 rounded-xl"
              />

              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description"
                className="w-full border p-3 rounded-xl"
              />

              <input
                name="fee"
                value={form.fee}
                onChange={handleChange}
                placeholder="Fee"
                className="w-full border p-3 rounded-xl"
              />

              <input
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="Duration"
                className="w-full border p-3 rounded-xl"
              />

              <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">
                {edit ? "Update Course" : "Create Course"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
