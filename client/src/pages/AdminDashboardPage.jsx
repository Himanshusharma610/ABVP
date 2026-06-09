import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Dashboard from "../components/admin/Dashboard";
import ComplaintList from "../components/admin/ComplaintList";
import ComplaintDetail from "../components/admin/ComplaintDetail";
import {
  HiOutlineViewGrid,
  HiOutlineInbox,
  HiOutlineLogout,
} from "react-icons/hi";

export default function AdminDashboardPage() {
  const { admin, logout } = useAuth();
  const location = useLocation();

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  const isActive = (path) => {
    if (path === "/admin/dashboard" && location.pathname === "/admin/dashboard")
      return true;
    if (path !== "/admin/dashboard" && location.pathname.startsWith(path))
      return true;
    return false;
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-6 min-h-[70vh]">
        {/* Sidebar Navigation */}
      <div className="w-full md:w-56 shrink-0">
        <div className="bg-white rounded-lg border border-gray-200 p-3 sticky top-24 shadow-sm">
          <div className="mb-4 px-2 mt-2 text-center md:text-left">
            <p className="text-xl font-extrabold text-gray-800 uppercase tracking-widest mb-1">
              Admin Portal
            </p>
            <h2 className="text-lg font-bold text-gray-900 truncate">
              {admin.name}
            </h2>
          </div>

          <nav className="flex flex-col gap-1">
            <Link
              to="/admin/dashboard"
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
                isActive("/admin/dashboard")
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <HiOutlineViewGrid className="w-4 h-4" />
              Overview
            </Link>
            <Link
              to="/admin/complaints"
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
                isActive("/admin/complaints")
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <HiOutlineInbox className="w-4 h-4" />
              All Complaints
            </Link>

            <div className="h-px bg-gray-200 my-2" />

            <button
              onClick={logout}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 text-left"
            >
              <HiOutlineLogout className="w-4 h-4" />
              Logout
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 w-full max-w-full overflow-hidden">
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="complaints" element={<ComplaintList />} />
          <Route path="complaints/:id" element={<ComplaintDetail />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </div>
      </div>
    </div>
  );
}
