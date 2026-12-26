import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useLoginUserMutation } from "../redux/api/baseApi";
import { setCredentials } from "../redux/features/authSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

/**
 * Public login page supporting email/password sign-in and one-click demo credentials.
 */
export function LoginPage() {
  const token = useAppSelector((state) => state.auth.token);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [loginUser, { isLoading }] = useLoginUserMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const redirectPath =
    (location.state as { from?: { pathname?: string } })?.from?.pathname ||
    "/dashboard";

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");

    try {
      const response = await loginUser({ email, password }).unwrap();
      dispatch(setCredentials(response.data));
      navigate(redirectPath, { replace: true });
    } catch (error) {
      const msg =
        (error as { data?: { message?: string } })?.data?.message ||
        "Could not sign in. Verify your email and password.";
      setErrorMsg(msg);
    }
  };

  const fillDemoAccount = () => {
    setEmail("demo@harboraid.org");
    setPassword("HarborAid2026!");
    setErrorMsg("");
  };

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="rounded-xl border border-[#DCE4EC] bg-white p-7 sm:p-8">
          <h1 className="font-display text-2xl font-extrabold text-[#0E2235]">
            Sign In to HarborAid
          </h1>
          <p className="mt-2 text-sm text-[#4A6075]">
            Access the relief dashboard to track category metrics and manage donation campaigns.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.org"
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
              />
            </div>

            {errorMsg && (
              <p className="rounded-md bg-[#FEE2E2] px-3 py-2 text-sm font-medium text-[#991B1B]">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[46px] w-full rounded-md bg-[#0B6E75] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#085459] disabled:opacity-60"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-5 rounded-lg border border-[#DCE4EC] bg-[#F7F9FB] p-4">
            <p className="text-xs font-semibold text-[#0E2235]">
              Demo Coordinator Account
            </p>
            <p className="mt-1 text-xs text-[#4A6075]">
              demo@harboraid.org / HarborAid2026!
            </p>
            <button
              type="button"
              onClick={fillDemoAccount}
              className="mt-3 inline-flex min-h-[38px] items-center rounded-md border border-[#0B6E75] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B6E75] hover:bg-[#E4F2F3]"
            >
              Fill Demo Credentials
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-[#4A6075]">
            Need an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#0B6E75] hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
