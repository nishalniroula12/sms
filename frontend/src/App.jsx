import { useState } from "react";
import Sidebar from "./components/Sidebar";
import { Routes, Route } from "react-router-dom";
import Course from "./pages/Course";
import Teacher from "./pages/Teacher";
import Student from "./pages/Student";
import Dashboard from "./pages/Dashboard";
import User from "./pages/User";
import Register from "./pages/Register";
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./pages/ProtectedRoute";
// import Logout  from "./pages/Logout";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      {/* <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} /> */}

      {/* Main */}
      {/* <div className="flex-1 md:ml-64 flex flex-col">

          {/* 🔝 Header */}
      {/* <header className="bg-white border-b shadow-sm px-6 py-4 flex justify-between items-center"> */}

      {/* Left */}
      {/* <div className="flex items-center gap-3">
              <button
                className="md:hidden text-xl"
                onClick={() => setIsOpen(true)}
              >
                ☰
              </button>
            </div> */}

      {/* Right */}

      {/* </header> */}

      {/* Content */}
      <main className="p-6 overflow-y-auto">
        <Routes>
          <Route path="/" element={<User />} />
          <Route path="/register" element={<Register />} />
        
            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/courses" element={<Course />} />
              <Route path="/courses/:id" element={<Course />} />
              <Route path="/teachers" element={<Teacher />} />
              <Route path="/students" element={<Student />} />
            </Route>
          </Route>
        </Routes>
      </main>
    </div>
  );
}
