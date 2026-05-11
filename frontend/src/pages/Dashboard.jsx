import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [courses, setCourses] = useState(0);
  const [teachers, setTeachers] = useState(0);
  const [students, setStudents] = useState(0);

  const fetchData = async () => {
    try {
      const c = await axios.get("http://localhost:5000/api/courses", {
        withCredentials: true,
      });
      const t = await axios.get("http://localhost:5000/api/teachers", {
        withCredentials: true,
      });
      const s = await axios.get("http://localhost:5000/api/students", {
        withCredentials: true,
      });

      setCourses(c.data.course.length || 0);
      setTeachers(t.data.teachers.length || 0);
      setStudents(s.data.students.length || 0);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">📊 Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* COURSES */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-500">Total Courses</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">{courses}</p>
        </div>

        {/* TEACHERS */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-500">Total Teachers</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">{teachers}</p>
        </div>

        {/* STUDENTS */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-500">Total Students</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">{students}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
