import { NavLink, useNavigate } from "react-router-dom";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import axios from "axios";

export default function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();

  const fetchlogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/logout",
        {},
        { withCredentials: true }
      );
      localStorage.removeItem("token");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all duration-200 ${
      isActive
        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
        : "text-slate-300 hover:bg-slate-800/60"
    }`;

  return (
    <div
      className={`
        fixed top-0 left-0
        h-screen w-64
        flex flex-col
        bg-slate-950 border-r border-white/10
        z-50
        transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
    >
      {/* HEADER */}
      <div className="px-5 py-5 border-b border-white/10 shrink-0">
        <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          🎓 Panchakanya
        </h2>
      </div>

      {/* SEARCH */}
      <div className="p-4 shrink-0">
        <div className="relative">
          <MagnifyingGlassIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-white/5 border border-white/10 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* NAV */}
      <nav className="flex-1 px-3 flex flex-col gap-1 overflow-y-auto">
        <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/courses"   className={linkClass}>Courses</NavLink>
        <NavLink to="/students"  className={linkClass}>Students</NavLink>
        <NavLink to="/teachers"  className={linkClass}>Teachers</NavLink>
      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t border-white/10 shrink-0">
        <button
          onClick={fetchlogout}
          className="w-full py-2 rounded-xl bg-gradient-to-r from-red-500 to-red-600 hover:opacity-90 transition font-medium text-white text-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
}