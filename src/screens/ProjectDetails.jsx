import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, RefreshCw } from "lucide-react";
import { HyperText } from "@/components/ui/hyper-text";
import { API_BASE_URL } from "@/lib/apiBase";
import "./ProjectDetails.css";

const API_URL = `${API_BASE_URL}/projects`;
const FALLBACK_IMAGE = "/pic.png";

const getSafeUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) return "";

  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.href
      : "";
  } catch {
    return "";
  }
};

function GitHubIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    let active = true;

    const fetchProject = async () => {
      setLoading(true);
      setError("");
      setProject(null);

      try {
        const res = await fetch(`${API_URL}/${id}`);

        if (res.status === 404) {
          if (active) setError("not-found");
          return;
        }

        if (!res.ok) {
          throw new Error("Could not load this project right now.");
        }

        const data = await res.json();
        const found = data?.Portfolios;

        if (!found) {
          if (active) setError("not-found");
          return;
        }

        if (active) setProject(found);
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load this project right now.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (!id) {
      setError("not-found");
      setLoading(false);
      return undefined;
    }

    fetchProject();

    return () => {
      active = false;
    };
  }, [id, reloadKey]);

  if (loading) {
    return (
      <section className="project-details project-details--state">
        <div className="container">
          <div className="project-details__loader" role="status" aria-live="polite">
            <span className="project-details__spinner" aria-hidden="true" />
            <p>Loading project...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!project) {
    const notFound = error === "Not-found";

    return (
      <section className="project-details project-details--state">
        <div className="container">
          <motion.div
            className="project-details__state-card"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1>{notFound ? "Project not found" : "Something went wrong"}</h1>
            <p>
              {notFound
                ? "This project may have been removed or the link is incorrect."
                : error}
            </p>

            <div className="project-details__state-actions">
              {!notFound && (
                <button
                  type="button"
                  className="project-details__btn project-details__btn--primary"
                  onClick={() => setReloadKey((current) => current + 1)}
                >
                  <RefreshCw size={18} /> Try again
                </button>
              )}

              <Link
                to="/projects"
                className="project-details__btn project-details__btn--ghost"
              >
                <ArrowLeft size={18} /> Back to Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  const title = project.title?.trim() || "Untitled Project";
  const description =
    project.fullDescription?.trim() ||
    project.description?.trim() ||
    "No description available for this project yet.";
  const technologies = Array.isArray(project.technologies)
    ? project.technologies.filter(
        (technology) => typeof technology === "string" && technology.trim(),
      )
    : [];
  const githubLink = getSafeUrl(project.githubLink);
  const liveLink = getSafeUrl(project.liveLink);
  const image = project.image?.trim() || FALLBACK_IMAGE;

  return (
    <motion.article
      className="project-details"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="container">
        <Link to="/projects" className="project-details__back">
          <ArrowLeft size={18} /> Back to Projects
        </Link>

        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-12 col-lg-6">
            <motion.div
              className="project-details__media"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            >
              <img
                src={image}
                alt={title}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
            </motion.div>
          </div>

          <div className="col-12 col-lg-6">
            <motion.div
              className="project-details__content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
            >
              <h4 className="project-details__eyebrow">Project Details</h4>

              <HyperText
                key={title}
                as="h1"
                className="project-details__title"
                duration={1800}
              >
                {title}
              </HyperText>

              {technologies.length > 0 && (
                <div className="project-details__tech">
                  {technologies.map((technology, index) => (
                    <span
                      className="project-details__chip"
                      key={`${technology}-${index}`}
                    >
                      {technology.trim()}
                    </span>
                  ))}
                </div>
              )}

              <p className="project-details__description">{description}</p>

              {(githubLink || liveLink) && (
                <div className="project-details__actions">
                  {githubLink && (
                    <a
                      className="project-details__btn project-details__btn--primary"
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubIcon /> GitHub Repo
                    </a>
                  )}

                  {liveLink && (
                    <a
                      className="project-details__btn project-details__btn--ghost"
                      href={liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectDetails;
