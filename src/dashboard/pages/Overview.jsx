import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FolderKanban,
  Layers,
  Mail,
  Newspaper,
  RefreshCw,
  Sparkles,
  Wrench,
} from "lucide-react";
import Loader from "../components/Loader";
import StatCard from "../components/StatCard";
import { blogsApi, homeApi, messagesApi, projectsApi } from "../services/api";

const PAGE_COUNT = 7;

const formatDate = (value) => {
  if (!value) return "Unknown date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function Overview() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [data, setData] = useState({
    home: null,
    projects: [],
    blogs: [],
    services: [],
    skills: [],
    messages: [],
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    const [homeResult, projectsResult, blogsResult, messagesResult] =
      await Promise.allSettled([
        homeApi.get(),
        projectsApi.list(),
        blogsApi.list(),
        messagesApi.list(),
      ]);

    const home =
      homeResult.status === "fulfilled" ? homeResult.value : null;
    const projects =
      projectsResult.status === "fulfilled" ? projectsResult.value : [];
    const blogs = blogsResult.status === "fulfilled" ? blogsResult.value : [];
    const messages =
      messagesResult.status === "fulfilled" ? messagesResult.value : [];
    const services = Array.isArray(home?.servicesPage?.cards)
      ? home.servicesPage.cards
      : [];
    const skills = Array.isArray(home?.skills?.items) ? home.skills.items : [];

    setData({ home, projects, blogs, services, skills, messages });

    if (
      projectsResult.status === "rejected" &&
      blogsResult.status === "rejected"
    ) {
      setError(
        "Could not load dashboard data. Make sure the backend is running.",
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const unreadCount = useMemo(
    () => data.messages.filter((message) => !message?.read).length,
    [data.messages],
  );

  const activity = useMemo(() => {
    const items = [
      ...data.projects.map((project) => ({
        id: `project-${project?._id || project?.title}`,
        label: `Project: ${project?.title || "Untitled"}`,
        date: project?.createdAt || project?.updatedAt,
      })),
      ...data.blogs.map((blog) => ({
        id: `blog-${blog?._id || blog?.title}`,
        label: `Blog: ${blog?.title || "Untitled"}`,
        date: blog?.createdAt || blog?.date,
      })),
    ];

    if (data.home?.updatedAt) {
      items.push({
        id: "home-updated",
        label: "Home page content updated",
        date: data.home.updatedAt,
      });
    }

    return items
      .filter((item) => item.date)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 6);
  }, [data]);

  if (loading) {
    return <Loader label="Loading overview..." />;
  }

  return (
    <motion.div
      className="dash-page"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {error && (
        <div className="dash-alert dash-alert--error">
          <span>{error}</span>
          <button type="button" className="dash-btn dash-btn--ghost" onClick={load}>
            <RefreshCw size={15} /> Retry
          </button>
        </div>
      )}

      <section className="dash-stat-grid">
        <StatCard
          index={0}
          icon={<Layers size={22} />}
          label="Total Pages"
          value={PAGE_COUNT}
          hint="Public routes"
        />
        <StatCard
          index={1}
          icon={<FolderKanban size={22} />}
          label="Projects"
          value={data.projects.length}
          hint="Portfolio items"
        />
        <StatCard
          index={2}
          icon={<Newspaper size={22} />}
          label="Blog Posts"
          value={data.blogs.length}
          hint="Published articles"
        />
        <StatCard
          index={3}
          icon={<Wrench size={22} />}
          label="Services"
          value={data.services.length}
          hint="Offered services"
        />
        <StatCard
          index={4}
          icon={<Sparkles size={22} />}
          label="Skills"
          value={data.skills.length}
          hint="Listed skills"
        />
        <StatCard
          index={5}
          icon={<Mail size={22} />}
          label="Messages"
          value={data.messages.length}
          hint={`${unreadCount} unread`}
        />
      </section>

      <div className="dash-grid-2">
        <section className="dash-card dash-card--pad">
          <div className="dash-section-head">
            <div>
              <h2>Recent activity</h2>
              <p>Your latest content changes.</p>
            </div>
            <button
              type="button"
              className="dash-btn dash-btn--ghost"
              onClick={load}
            >
              <RefreshCw size={15} /> Refresh
            </button>
          </div>

          {activity.length === 0 ? (
            <p className="dash-muted">No recent activity yet.</p>
          ) : (
            <ul className="dash-activity">
              {activity.map((item) => (
                <li key={item.id}>
                  <span className="dash-activity__dot" />
                  <span className="dash-activity__label">{item.label}</span>
                  <span className="dash-activity__date">
                    {formatDate(item.date)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="dash-card dash-card--pad">
          <div className="dash-section-head">
            <div>
              <h2>Quick actions</h2>
              <p>Jump straight to a section.</p>
            </div>
          </div>

          <div className="dash-quick-links">
            <Link to="/dashboard/home">Edit home page</Link>
            <Link to="/dashboard/skills">Manage skills</Link>
            <Link to="/dashboard/services">Manage services</Link>
            <Link to="/dashboard/projects">Manage projects</Link>
            <Link to="/dashboard/blogs">Manage blogs</Link>
            <Link to="/dashboard/messages">
              View messages {unreadCount > 0 && `(${unreadCount} new)`}
            </Link>
            <Link to="/dashboard/settings">Site settings</Link>
          </div>
        </section>
      </div>
    </motion.div>
  );
}

export default Overview;
