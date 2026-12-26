import { MotionConfig } from "framer-motion";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { PrivateRoute } from "./components/PrivateRoute";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { MainLayout } from "./layouts/MainLayout";
import { AllDonationsPage } from "./pages/AllDonationsPage";
import { DonationDetailPage } from "./pages/DonationDetailPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { CreateDonationPage } from "./pages/dashboard/CreateDonationPage";
import { DashboardDonationsPage } from "./pages/dashboard/DashboardDonationsPage";
import { DashboardHomePage } from "./pages/dashboard/DashboardHomePage";

/**
 * Root application router configuring public pages and protected dashboard routes.
 */
export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/donations" element={<AllDonationsPage />} />
            <Route path="/donations/:id" element={<DonationDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<DashboardHomePage />} />
            <Route path="donations" element={<DashboardDonationsPage />} />
            <Route path="create-donation" element={<CreateDonationPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
