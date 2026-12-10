import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { getUser } from "../services/auth";

const pageMeta = {
  "/dashboard": {
    title: "Overview",
    subtitle: "Welcome back! Here is what is happening.",
  },
  "/dashboard/home": {
    title: "Home Page Editor",
    subtitle: "Update your hero section and feature cards.",
  },
  "/dashboard/skills": {
    title: "Skills Manager",
    subtitle: "Add new skills and update your proficiency levels.",
  },
  "/dashboard/services": {
    title: "Services Manager",
    subtitle: "Add, edit and remove the services you offer.",
  },
  "/dashboard/projects": {
    title: "Projects",
    subtitle: "Manage your portfolio projects.",
  },
  "/dashboard/blogs": {
    title: "Blogs",
    subtitle: "Manage your blog posts.",
  },
  "/dashboard/messages": {
    title: "Messages",
    subtitle: "Contact form submissions from your website.",
  },
  "/dashboard/settings": {
    title: "Settings",
    subtitle: "Contact details and site information.",
  },
};

function Topbar({ onMenu }) {
  const location = useLocation();
  const meta =
    pageMeta[location.pathname] || { title: "Dashboard", subtitle: "" };
  const user = getUser();
  const displayName = user?.name || "Administrator";

  return (
    <header className="dash-topbar">
      <button
        type="button"
        className="dash-icon-btn dash-topbar__menu"
        onClick={onMenu}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className="dash-topbar__titles">
        <h1>{meta.title}</h1>
        <p>{meta.subtitle}</p>
      </div>

      <div className="dash-topbar__actions">
        <InteractiveHoverButton
          type="button"
          className="dash-view-site"
          style={{
            borderRadius: "20px",
            borderColor: "#3b82f6",
            borderWidth: "2px",
            borderStyle: "solid",
          }}
          onClick={() => window.open("/home", "_blank", "noopener")}
        >
          View Website
        </InteractiveHoverButton>

        <div className="dash-user" title={user?.email || displayName}>
          <span className="dash-user__avatar">
            {displayName.slice(0, 1).toUpperCase()}
          </span>
          <span className="dash-user__name">{displayName}</span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
