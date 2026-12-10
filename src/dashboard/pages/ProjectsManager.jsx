import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import { useToast } from "../components/Toast";
import { projectsApi } from "../services/api";

const emptyProject = {
  title: "",
  description: "",
  fullDescription: "",
  image: "",
  technologies: "",
  githubLink: "",
  liveLink: "",
};

const isUrl = (value) => {
  if (!value) return true;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};

function ProjectsManager() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const [formErrors, setFormErrors] = useState({});
  const [confirmId, setConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await projectsApi.list();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Could not load projects");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setForm(emptyProject);
    setEditingId(null);
    setFormOpen(false);
    setFormErrors({});
  };

  const startAdd = () => {
    setForm(emptyProject);
    setEditingId(null);
    setFormOpen(true);
    setFormErrors({});
  };

  const startEdit = (project) => {
    setForm({
      title: project?.title || "",
      description: project?.description || "",
      fullDescription: project?.fullDescription || "",
      image: project?.image || "",
      technologies: Array.isArray(project?.technologies)
        ? project.technologies.join(", ")
        : "",
      githubLink: project?.githubLink || "",
      liveLink: project?.liveLink || "",
    });
    setEditingId(project?._id || null);
    setFormOpen(true);
    setFormErrors({});
  };

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFormErrors((current) => ({ ...current, [field]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.title.trim()) nextErrors.title = "Title is required";
    if (!form.description.trim())
      nextErrors.description = "Description is required";
    if (!form.image.trim()) nextErrors.image = "Image path or URL is required";
    if (!form.technologies.trim()) {
      nextErrors.technologies = "Add at least one technology";
    }
    if (!isUrl(form.githubLink.trim())) {
      nextErrors.githubLink = "Enter a valid URL";
    }
    if (!isUrl(form.liveLink.trim())) {
      nextErrors.liveLink = "Enter a valid URL";
    }

    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      showToast("Please fix the highlighted fields", "error");
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      fullDescription: form.fullDescription.trim(),
      image: form.image.trim(),
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      githubLink: form.githubLink.trim(),
      liveLink: form.liveLink.trim(),
    };

    setSaving(true);

    try {
      if (editingId) {
        await projectsApi.update(editingId, payload);
        showToast("Project updated");
      } else {
        await projectsApi.create(payload);
        showToast("Project added");
      }

      resetForm();
      await load();
    } catch (err) {
      showToast(err.message || "Could not save project", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmId) return;

    setDeleting(true);

    try {
      await projectsApi.remove(confirmId);
      setProjects((current) =>
        current.filter((project) => project?._id !== confirmId),
      );
      showToast("Project deleted");
      setConfirmId(null);
    } catch (err) {
      showToast(err.message || "Could not delete project", "error");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loader label="Loading projects..." />;
  }

  return (
    <motion.div
      className="dash-page"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <section className="dash-card dash-card--pad">
        <div className="dash-section-head">
          <div>
            <h2>Portfolio projects</h2>
            <p>
              {projects.length} project{projects.length === 1 ? "" : "s"} shown
              on your public projects page.
            </p>
          </div>
          <button
            type="button"
            className="dash-btn dash-btn--primary"
            onClick={startAdd}
          >
            <Plus size={16} /> Add project
          </button>
        </div>

        {error && (
          <div className="dash-alert dash-alert--error">
            <span>{error}</span>
            <button type="button" className="dash-btn dash-btn--ghost" onClick={load}>
              Retry
            </button>
          </div>
        )}

        {formOpen && (
          <form
            className="dash-subcard dash-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <h4>{editingId ? "Edit project" : "New project"}</h4>

            <div className="dash-form-grid">
              <FormField
                label="Title"
                htmlFor="project-title"
                error={formErrors.title}
              >
                <input
                  id="project-title"
                  className="dash-input"
                  value={form.title}
                  onChange={(event) => handleChange("title", event.target.value)}
                />
              </FormField>

              <FormField
                label="Image path or URL"
                htmlFor="project-image"
                error={formErrors.image}
                hint="/project.png or https://..."
              >
                <input
                  id="project-image"
                  className="dash-input"
                  value={form.image}
                  onChange={(event) => handleChange("image", event.target.value)}
                />
              </FormField>

              <FormField
                label="Short description"
                htmlFor="project-description"
                error={formErrors.description}
                hint="Shown on project cards."
                className="dash-span-2"
              >
                <textarea
                  id="project-description"
                  className="dash-input dash-textarea"
                  rows="3"
                  value={form.description}
                  onChange={(event) =>
                    handleChange("description", event.target.value)
                  }
                />
              </FormField>

              <FormField
                label="Full description"
                htmlFor="project-full-description"
                hint="Shown on the project details page. Falls back to the short description if empty."
                className="dash-span-2"
              >
                <textarea
                  id="project-full-description"
                  className="dash-input dash-textarea"
                  rows="5"
                  value={form.fullDescription}
                  onChange={(event) =>
                    handleChange("fullDescription", event.target.value)
                  }
                />
              </FormField>

              <FormField
                label="Technologies"
                htmlFor="project-technologies"
                error={formErrors.technologies}
                hint="Comma separated, e.g. React, MongoDB, CSS"
              >
                <input
                  id="project-technologies"
                  className="dash-input"
                  value={form.technologies}
                  onChange={(event) =>
                    handleChange("technologies", event.target.value)
                  }
                />
              </FormField>

              <FormField
                label="GitHub link"
                htmlFor="project-github"
                error={formErrors.githubLink}
              >
                <input
                  id="project-github"
                  className="dash-input"
                  value={form.githubLink}
                  onChange={(event) =>
                    handleChange("githubLink", event.target.value)
                  }
                />
              </FormField>

              <FormField
                label="Live link"
                htmlFor="project-live"
                error={formErrors.liveLink}
                className="dash-span-2"
              >
                <input
                  id="project-live"
                  className="dash-input"
                  value={form.liveLink}
                  onChange={(event) =>
                    handleChange("liveLink", event.target.value)
                  }
                />
              </FormField>
            </div>

            <div className="dash-form-actions">
              <button
                type="submit"
                className="dash-btn dash-btn--primary"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save project"}
              </button>
              <button
                type="button"
                className="dash-btn dash-btn--ghost"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {!error && projects.length === 0 ? (
          <EmptyState
            title="No projects yet"
            message="Add your first project so visitors can see your work."
          />
        ) : (
          <div className="dash-collection-grid">
            {projects.map((project, index) => (
              <motion.article
                className="dash-collection-card"
                key={project?._id || `project-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ y: -12 }}
              >
                <div className="dash-collection-card__media">
                  <img
                    src={project?.image || "/pic.png"}
                    alt={project?.title || "Project"}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = "/pic.png";
                    }}
                  />
                </div>

                <div className="dash-collection-card__body">
                  <h3>{project?.title || "Untitled project"}</h3>
                  <p>{project?.description || "No description."}</p>

                  {Array.isArray(project?.technologies) &&
                    project.technologies.length > 0 && (
                      <div className="dash-chip-row">
                        {project.technologies.map((technology, chipIndex) => (
                          <span
                            className="dash-chip"
                            key={`${technology}-${chipIndex}`}
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}

                  <div className="dash-collection-card__actions">
                    {project?.githubLink && (
                      <a
                        className="dash-link-btn"
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Code2 size={15} /> Code
                      </a>
                    )}
                    {project?.liveLink && (
                      <a
                        className="dash-link-btn"
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink size={15} /> Live
                      </a>
                    )}

                    <div className="dash-card-actions">
                      <button
                        type="button"
                        className="dash-icon-btn"
                        onClick={() => startEdit(project)}
                        aria-label={`Edit ${project?.title || "project"}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="dash-icon-btn dash-icon-btn--danger"
                        onClick={() => setConfirmId(project?._id)}
                        aria-label={`Delete ${project?.title || "project"}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={confirmId !== null}
        title="Delete project"
        message="Delete this project permanently? This cannot be undone."
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmId(null)}
      />
    </motion.div>
  );
}

export default ProjectsManager;
