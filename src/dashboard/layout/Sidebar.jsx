import { NavLink, useNavigate } from "react-router-dom";
import {
  FolderKanban,
  Home,
  LayoutDashboard,
  LogOut,
  Mail,
  Newspaper,
  Settings,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { clearSession } from "../services/auth";

const links = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/home", label: "Home Page", icon: Home },
  { to: "/dashboard/skills", label: "Skills", icon: Sparkles },
  { to: "/dashboard/services", label: "Services", icon: Wrench },
  { to: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { to: "/dashboard/blogs", label: "Blogs", icon: Newspaper },
  { to: "/dashboard/messages", label: "Messages", icon: Mail },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

function Sidebar({ open, collapsed, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate("/dashboard/login", { replace: true });
  };

  return (
    <>
      <div
        className={`dash-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`dash-sidebar ${open ? "is-open" : ""} ${
          collapsed ? "is-collapsed" : ""
        }`}
      >
        <div className="dash-brand">
          <span className="dash-brand__dot" />
          <span className="dash-brand__text">
            Dildar<span className="dash-brand__accent">Panel.</span>
          </span>
          <button
            type="button"
            className="dash-sidebar__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <p className="dash-sidebar__heading">Main menu</p>

        <nav className="dash-nav">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `dash-nav__link ${isActive ? "is-active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="dash-sidebar__bottom">
          <button
            type="button"
            className="dash-nav__link dash-nav__link--button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
