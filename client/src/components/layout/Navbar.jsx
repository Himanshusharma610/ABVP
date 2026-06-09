import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiOutlineHome,
  HiOutlineDocumentAdd,
  HiOutlineSearch,
  HiOutlineShieldCheck,
  HiOutlineLogout,
  HiOutlineViewGrid,
} from "react-icons/hi";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { admin, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { to: "/", label: "Home", icon: HiOutlineHome },
    { to: "/submit", label: "Submit Complaint", icon: HiOutlineDocumentAdd },
    { to: "/track", label: "Track Status", icon: HiOutlineSearch },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm w-full flex justify-center">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-orange-600 flex items-center justify-center">
              <HiOutlineShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-900 leading-tight">
                ABVP Amity
              </h1>
              <p className="text-[10px] text-gray-500 font-semibold -mt-0.5 tracking-wide uppercase">
                Student Helpdesk
              </p>
            </div>
          </Link>

          {/* Desktop Nav - Center */}
          <div className="hidden md:flex items-center justify-center flex-1 px-8 gap-8 lg:gap-16">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive(to)
                    ? "text-orange-700 bg-orange-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            ))}
          </div>

          {/* Desktop Nav - Right (Admin) */}
          <div className="hidden md:flex items-center shrink-0">
            {admin ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/admin/dashboard"
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-bold ${
                    location.pathname.startsWith("/admin/dashboard")
                      ? "bg-orange-50 text-orange-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 border border-gray-200"
                  }`}
                >
                  <HiOutlineViewGrid className="w-5 h-5" />
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-bold text-red-600 hover:bg-red-50 border border-red-100"
                >
                  <HiOutlineLogout className="w-5 h-5" />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/admin/login"
                className="flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-bold bg-gray-900 text-white hover:bg-gray-800 transition-colors shadow-sm"
              >
                <HiOutlineShieldCheck className="w-5 h-5" />
                Admin Portal
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100"
          >
            {mobileOpen ? (
              <HiOutlineX className="w-6 h-6" />
            ) : (
              <HiOutlineMenuAlt3 className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white pb-4 px-4">
          <div className="flex flex-col gap-1 mt-3">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium ${
                  isActive(to)
                    ? "bg-orange-50 text-orange-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon className="w-5 h-5" />
                {label}
              </Link>
            ))}
            <div className="h-px bg-gray-200 my-2" />
            {admin ? (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  <HiOutlineViewGrid className="w-5 h-5" />
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <HiOutlineLogout className="w-5 h-5" />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium bg-gray-800 text-white"
              >
                <HiOutlineShieldCheck className="w-5 h-5" />
                Admin Panel
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
