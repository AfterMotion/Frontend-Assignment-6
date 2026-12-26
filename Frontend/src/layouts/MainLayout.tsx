import { Outlet } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";

/**
 * Shared public layout wrapping pages with persistent header and footer.
 */
export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FB]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
