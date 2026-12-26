import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  PlusCircle,
  X
} from "lucide-react";
import { logout } from "../redux/features/authSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

const SIDEBAR_ITEMS = [
  { to: "/dashboard", label: "Overview & Analytics", icon: LayoutDashboard, end: true },
  { to: "/dashboard/donations", label: "All Donation Posts", icon: ListChecks, end: false },
  { to: "/dashboard/create-donation", label: "Create Donation Post", icon: PlusCircle, end: false }
];

/**
 * Private dashboard shell featuring responsive sidebar navigation and top bar.
 */
export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F7F9FB] lg:grid lg:grid-cols-[260px_1fr]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#0E2235]/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-[#DCE4EC] bg-white p-5 transition-transform lg:static lg:w-auto lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#EDF3F7] pb-4">
            <Link to="/" className="flex items-center gap-2.5">
              <svg
                width="30"
                height="30"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <rect width="36" height="36" rx="8" fill="#0B6E75" />
                <path
                  d="M18 8v20M10 18h16"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="27" cy="9" r="3.5" fill="#C84B11" />
              </svg>
              <span className="font-display text-lg font-bold text-[#0E2235]">
                HarborAid
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close dashboard sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE4EC] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="mt-6 space-y-1.5" aria-label="Dashboard navigation">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `relative flex min-h-[44px] items-center gap-3 rounded-md px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#E4F2F3] text-[#085459]"
                        : "text-[#4A6075] hover:bg-[#F7F9FB] hover:text-[#0E2235]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="dashboard-active-pill"
                          className="absolute inset-y-1.5 left-0 w-1 rounded-r bg-[#0B6E75]"
                        />
                      )}
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-[#EDF3F7] pt-5">
          <div className="rounded-lg bg-[#F7F9FB] p-3">
            <p className="text-xs font-medium text-[#4A6075]">Signed in as</p>
            <p className="truncate font-display text-sm font-bold text-[#0E2235]">
              {user?.name || "Coordinator"}
            </p>
            <p className="truncate text-xs text-[#4A6075]">{user?.email}</p>
          </div>

          <Link
            to="/"
            className="flex min-h-[44px] items-center gap-2 rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm font-semibold text-[#0E2235] transition-colors hover:border-[#0B6E75]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Public Site
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-[44px] w-full items-center gap-2 rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm font-semibold text-[#C84B11] transition-colors hover:border-[#C84B11] hover:bg-[#FCECE4]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-col">
        <header className="flex items-center justify-between border-b border-[#DCE4EC] bg-white px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open dashboard menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE4EC] text-[#0E2235] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-[#0E2235] sm:text-xl">
                Relief Operations Dashboard
              </h1>
            </div>
          </div>

          <Link
            to="/dashboard/create-donation"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B6E75] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#085459]"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Add Donation Post</span>
            <span className="sm:hidden">New Post</span>
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
