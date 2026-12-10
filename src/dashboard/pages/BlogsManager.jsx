import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Pencil, Plus, Trash2, User } from "lucide-react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import { useToast } from "../components/Toast";
import { blogsApi } from "../services/api";

const today = () => new Date().toISOString().slice(0, 10);

const emptyBlog = () => ({
  title: "",
  description: "",
  image: "",
  author: "",
  date: today(),
  content: "",
});

const formatDate = (value) => {
  if (!value) return "No date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No date";
  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function BlogsManager() {
  const { showToast } = useToast();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyBlog);
  const [formErrors, setFormErrors] = useState({});
  const [confirmId, setConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await blogsApi.list();
      setBlogs(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Could not load blogs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setForm(emptyBlog());
    setEditingId(null);
    setFormOpen(false);
    setFormErrors({});
  };

  const startAdd = () => {
    setForm(emptyBlog());
    setEditingId(null);
    setFormOpen(true);
    setFormErrors({});
  };

  const startEdit = (blog) => {
    setForm({
      title: blog?.title || "",
      description: blog?.description || "",
      image: blog?.image || "",
      author: blog?.author || "",
      date: blog?.date ? String(blog.date).slice(0, 10) : today(),
      content: blog?.content || "",
    });
    setEditingId(blog?._id || null);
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
    if (!form.author.trim()) nextErrors.author = "Author is required";
    if (!form.date) nextErrors.date = "Date is required";
    if (!form.content.trim()) nextErrors.content = "Content is required";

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
      image: form.image.trim(),
      author: form.author.trim(),
      date: form.date,
      content: form.content.trim(),
    };

    setSaving(true);

    try {
      if (editingId) {
        await blogsApi.update(editingId, payload);
        showToast("Blog updated");
      } else {
        await blogsApi.create(payload);
        showToast("Blog added");
      }

      resetForm();
      await load();
    } catch (err) {
      showToast(err.message || "Could not save blog", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmId) return;

    setDeleting(true);

    try {
      await blogsApi.remove(confirmId);
      setBlogs((current) => current.filter((blog) => blog?._id !== confirmId));
      showToast("Blog deleted");
      setConfirmId(null);
    } catch (err) {
      showToast(err.message || "Could not delete blog", "error");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loader label="Loading blogs..." />;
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
            <h2>Blog posts</h2>
            <p>
              {blogs.length} post{blogs.length === 1 ? "" : "s"} published on
              your website.
            </p>
          </div>
          <button
            type="button"
            className="dash-btn dash-btn--primary"
            onClick={startAdd}
          >
            <Plus size={16} /> Add blog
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
            <h4>{editingId ? "Edit blog" : "New blog"}</h4>

            <div className="dash-form-grid">
              <FormField
                label="Title"
                htmlFor="blog-title"
                error={formErrors.title}
              >
                <input
                  id="blog-title"
                  className="dash-input"
                  value={form.title}
                  onChange={(event) => handleChange("title", event.target.value)}
                />
              </FormField>

              <FormField
                label="Image path or URL"
                htmlFor="blog-image"
                error={formErrors.image}
                hint="/blog.png or https://..."
              >
                <input
                  id="blog-image"
                  className="dash-input"
                  value={form.image}
                  onChange={(event) => handleChange("image", event.target.value)}
                />
              </FormField>

              <FormField
                label="Author"
                htmlFor="blog-author"
                error={formErrors.author}
              >
                <input
                  id="blog-author"
                  className="dash-input"
                  value={form.author}
                  onChange={(event) => handleChange("author", event.target.value)}
                />
              </FormField>

              <FormField
                label="Date"
                htmlFor="blog-date"
                error={formErrors.date}
              >
                <input
                  id="blog-date"
                  className="dash-input"
                  type="date"
                  value={form.date}
                  onChange={(event) => handleChange("date", event.target.value)}
                />
              </FormField>

              <FormField
                label="Short description"
                htmlFor="blog-description"
                error={formErrors.description}
                className="dash-span-2"
              >
                <textarea
                  id="blog-description"
                  className="dash-input dash-textarea"
                  rows="2"
                  value={form.description}
                  onChange={(event) =>
                    handleChange("description", event.target.value)
                  }
                />
              </FormField>

              <FormField
                label="Content"
                htmlFor="blog-content"
                error={formErrors.content}
                className="dash-span-2"
              >
                <textarea
                  id="blog-content"
                  className="dash-input dash-textarea"
                  rows="6"
                  value={form.content}
                  onChange={(event) => handleChange("content", event.target.value)}
                />
              </FormField>
            </div>

            <div className="dash-form-actions">
              <button
                type="submit"
                className="dash-btn dash-btn--primary"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save blog"}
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

        {!error && blogs.length === 0 ? (
          <EmptyState
            title="No blog posts yet"
            message="Write your first article to share it on the website."
          />
        ) : (
          <div className="dash-collection-grid">
            {blogs.map((blog, index) => (
              <motion.article
                className="dash-collection-card"
                key={blog?._id || `blog-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ y: -12 }}
              >
                <div className="dash-collection-card__media">
                  <img
                    src={blog?.image || "/pic.png"}
                    alt={blog?.title || "Blog"}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = "/pic.png";
                    }}
                  />
                </div>

                <div className="dash-collection-card__body">
                  <h3>{blog?.title || "Untitled post"}</h3>
                  <p>{blog?.description || "No description."}</p>

                  <div className="dash-meta-row">
                    <span>
                      <User size={14} /> {blog?.author || "Unknown author"}
                    </span>
                    <span>
                      <CalendarDays size={14} /> {formatDate(blog?.date)}
                    </span>
                  </div>

                  <div className="dash-collection-card__actions">
                    <div className="dash-card-actions">
                      <button
                        type="button"
                        className="dash-icon-btn"
                        onClick={() => startEdit(blog)}
                        aria-label={`Edit ${blog?.title || "blog"}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="dash-icon-btn dash-icon-btn--danger"
                        onClick={() => setConfirmId(blog?._id)}
                        aria-label={`Delete ${blog?.title || "blog"}`}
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
        title="Delete blog post"
        message="Delete this blog post permanently? This cannot be undone."
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmId(null)}
      />
    </motion.div>
  );
}

export default BlogsManager;
