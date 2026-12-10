import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { ToastProvider } from "../components/Toast";
import { authApi } from "../services/api";
import "../styles/dashboard.css";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    authApi.me().catch(() => {});
  }, []);

  useEffect(() => {
    const handleUnauthorized = () =>
      navigate("/dashboard/login", { replace: true });

    window.addEventListener("dashboard:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("dashboard:unauthorized", handleUnauthorized);
  }, [navigate]);

  const handleMenu = () => {
    if (window.matchMedia("(max-width: 1024px)").matches) {
      setSidebarOpen(true);
      return;
    }

    setCollapsed((current) => !current);
  };

  return (
    <ToastProvider>
      <div className="dashboard-shell">
        <Sidebar
          open={sidebarOpen}
          collapsed={collapsed}
          onClose={() => setSidebarOpen(false)}
        />
        <div className={`dash-main ${collapsed ? "is-collapsed" : ""}`}>
          <Topbar onMenu={handleMenu} />
          <main className="dash-content">
            <Outlet />
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}

export default DashboardLayout;
