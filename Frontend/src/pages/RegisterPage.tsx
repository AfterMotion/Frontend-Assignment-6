import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useRegisterUserMutation } from "../redux/api/baseApi";
import { setCredentials } from "../redux/features/authSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

/**
 * Public registration page for creating a new donor or coordinator account.
 */
export function RegisterPage() {
  const token = useAppSelector((state) => state.auth.token);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters long.");
      return;
    }

    try {
      const response = await registerUser({ name, email, password }).unwrap();
      dispatch(setCredentials(response.data));
      navigate("/dashboard", { replace: true });
    } catch (error) {
      const msg =
        (error as { data?: { message?: string } })?.data?.message ||
        "Registration failed. Please check your details.";
      setErrorMsg(msg);
    }
  };

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-md px-4 sm:px-6">
        <div className="rounded-xl border border-[#DCE4EC] bg-white p-7 sm:p-8">
          <h1 className="font-display text-2xl font-extrabold text-[#0E2235]">
            Create Your Account
          </h1>
          <p className="mt-2 text-sm text-[#4A6075]">
            Register to confirm relief donations, publish new campaigns, and view category analytics.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                User Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Nadia Rahman"
                className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#DCE4EC] px-3.5 py-2 text-sm text-[#0E2235]"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Email Address
              </label>
              <input
                id="reg-email"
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
                htmlFor="reg-password"
                className="block text-sm font-semibold text-[#0E2235]"
              >
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Minimum 6 characters"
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
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#4A6075]">
            Already registered?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#0B6E75] hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
