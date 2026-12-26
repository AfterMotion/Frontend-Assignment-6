import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, Menu, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { logout } from "../redux/features/authSlice";

/**
 * Primary top navigation bar adapting links based on authentication state.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    setMobileOpen(false);
    navigate("/");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
      isActive
        ? "text-[#0B6E75] bg-[#E4F2F3]"
        : "text-[#0E2235] hover:text-[#0B6E75] hover:bg-[#EDF3F7]"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE4EC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 rounded-md py-1 pr-2"
          aria-label="HarborAid Home"
        >
          <svg
            width="34"
            height="34"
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
          <span className="font-display text-xl font-bold tracking-tight text-[#0E2235]">
            HarborAid
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
          <NavLink to="/donations" className={navLinkClass}>
            All Donations
          </NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
              <div className="ml-2 flex items-center gap-3 border-l border-[#DCE4EC] pl-4">
                <span className="text-sm font-medium text-[#4A6075]">
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#DCE4EC] bg-white px-4 py-2 text-sm font-semibold text-[#0E2235] transition-colors hover:border-[#C84B11] hover:text-[#C84B11]"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="ml-2 inline-flex min-h-[44px] items-center rounded-md bg-[#0B6E75] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#085459]"
            >
              Login
            </Link>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#DCE4EC] text-[#0E2235] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCE4EC] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            <NavLink
              to="/donations"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              All Donations
            </NavLink>
            {user ? (
              <>
                <NavLink
                  to="/dashboard"
                  className={navLinkClass}
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </NavLink>
                <div className="mt-2 flex items-center justify-between border-t border-[#DCE4EC] pt-3">
                  <span className="text-sm font-medium text-[#4A6075]">
                    Signed in as {user.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#DCE4EC] px-4 py-2 text-sm font-semibold text-[#C84B11]"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0B6E75] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
