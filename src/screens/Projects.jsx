import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { API_BASE_URL } from "@/lib/apiBase";
import "./Project.css";

const FALLBACK_IMAGE = "/pic.png";

function Project() {
  const [ready, setReady] = useState(false);
  const [projects, setProjects] = useState([]);

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  useEffect(() => {
    let active = true;

    const fetchProjects = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/projects`);

        if (!res.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await res.json();

        if (active) {
          setProjects(Array.isArray(data?.Portfolios) ? data.Portfolios : []);
        }
      } catch (error) {
        console.log("Error fetching projects:", error);
      }
    };

    fetchProjects();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <motion.div
        className="container text-center my-5 mt-md-5 px-3"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        onAnimationComplete={() => setReady(true)}
        whileHover={ready ? { y: -12 } : undefined}
        whileTap={ready ? { y: -12 } : undefined}
        transition={{ duration: 0.5 }}
      >
        <h4 style={{ color: "#00c0ff" }}>Projects</h4>
        <h1 className="section-title">There are my Few Latest Projects</h1>
      </motion.div>

      <div className="container my-5">
        <div className="row g-4">
          {projects.map((project, index) => (
            <div
              className="col-md-6 col-lg-4"
              key={project?._id || `project-${index}`}
            >
              <Link
                to={`/projects/${project?._id || ""}`}
                className="project-card-link"
                aria-label={`View details for ${project?.title || "this project"}`}
              >
                <motion.div
                  className="project-card h-100"
                  whileHover={{ y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={project?.image || FALLBACK_IMAGE}
                    alt={project?.title || "Project"}
                    className="project-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />

                  <div className="project-card-body">
                    <h5 className="project-title">
                      {project?.title || "Untitled Project"}
                    </h5>

                    <p className="project-description">
                      {project?.description || "No description available."}
                    </p>
                  </div>
                </motion.div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Project;
