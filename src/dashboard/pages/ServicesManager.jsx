import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import { useToast } from "../components/Toast";
import { homeApi } from "../services/api";

const emptyCard = { title: "", description: "" };
const emptyPage = {
  heading: "Services",
  title: "What I Do for My Clients",
  cards: [],
};

function ServicesManager() {
  const { showToast } = useToast();
  const [servicesPage, setServicesPage] = useState(emptyPage);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [form, setForm] = useState(emptyCard);
  const [formErrors, setFormErrors] = useState({});
  const [confirmIndex, setConfirmIndex] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const data = await homeApi.get();
        const page =
          data?.servicesPage && typeof data.servicesPage === "object"
            ? data.servicesPage
            : {};

        if (active) {
          setServicesPage({
            ...page,
            heading: page.heading || emptyPage.heading,
            title: page.title || emptyPage.title,
            cards: Array.isArray(page.cards) ? page.cards : [],
          });
        }
      } catch (error) {
        if (active) {
          showToast(error.message || "Could not load services", "error");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    load();

    return () => {
      active = false;
    };
  }, [showToast]);

  const persist = async (nextCards, message) => {
    setSaving(true);
    try {
      const nextPage = { ...servicesPage, cards: nextCards };
      await homeApi.update({ servicesPage: nextPage });
      setServicesPage(nextPage);
      showToast(message);
      return true;
    } catch (error) {
      showToast(error.message || "Could not save services", "error");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setForm(emptyCard);
    setEditingIndex(null);
    setFormOpen(false);
    setFormErrors({});
  };

  const startAdd = () => {
    setForm(emptyCard);
    setEditingIndex(null);
    setFormOpen(true);
    setFormErrors({});
  };

  const startEdit = (index) => {
    const card = servicesPage.cards[index] || emptyCard;
    setForm({
      title: card.title || "",
      description: card.description || "",
    });
    setEditingIndex(index);
    setFormOpen(true);
    setFormErrors({});
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = "Title is required";
    if (!form.description.trim())
      nextErrors.description = "Description is required";
    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const cleanCard = {
      title: form.title.trim(),
      description: form.description.trim(),
    };

    const nextCards =
      editingIndex === null
        ? [...servicesPage.cards, cleanCard]
        : servicesPage.cards.map((card, index) =>
            index === editingIndex ? cleanCard : card,
          );

    const saved = await persist(
      nextCards,
      editingIndex === null ? "Service added" : "Service updated",
    );

    if (saved) resetForm();
  };

  const handleDelete = async () => {
    if (confirmIndex === null) return;

    setDeleting(true);
    const nextCards = servicesPage.cards.filter(
      (_, index) => index !== confirmIndex,
    );
    const saved = await persist(nextCards, "Service deleted");
    setDeleting(false);

    if (saved) setConfirmIndex(null);
  };

  const handleSaveSection = async () => {
    await persist(servicesPage.cards, "Section details saved");
  };

  if (loading) {
    return <Loader label="Loading services..." />;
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
            <h2>Section details</h2>
            <p>Heading and title shown on the services page.</p>
          </div>
          <button
            type="button"
            className="dash-btn dash-btn--ghost"
            onClick={handleSaveSection}
            disabled={saving}
          >
            Save section
          </button>
        </div>

        <div className="dash-form-grid">
          <FormField label="Heading" htmlFor="services-heading">
            <input
              id="services-heading"
              className="dash-input"
              value={servicesPage.heading}
              onChange={(event) =>
                setServicesPage((current) => ({
                  ...current,
                  heading: event.target.value,
                }))
              }
            />
          </FormField>

          <FormField label="Title" htmlFor="services-title">
            <input
              id="services-title"
              className="dash-input"
              value={servicesPage.title}
              onChange={(event) =>
                setServicesPage((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
            />
          </FormField>
        </div>
      </section>

      <section className="dash-card dash-card--pad">
        <div className="dash-section-head">
          <div>
            <h2>Services</h2>
            <p>
              {servicesPage.cards.length} service
              {servicesPage.cards.length === 1 ? "" : "s"} configured.
            </p>
          </div>
          <button
            type="button"
            className="dash-btn dash-btn--primary"
            onClick={startAdd}
          >
            <Plus size={16} /> Add service
          </button>
        </div>

        {servicesPage.cards.length > 6 && (
          <p className="dash-alert dash-alert--info">
            Your public services page displays the first 6 services only.
          </p>
        )}

        {formOpen && (
          <form
            className="dash-subcard dash-form"
            onSubmit={handleFormSubmit}
            noValidate
          >
            <h4>{editingIndex === null ? "New service" : "Edit service"}</h4>

            <FormField
              label="Title"
              htmlFor="service-title"
              error={formErrors.title}
            >
              <input
                id="service-title"
                className="dash-input"
                value={form.title}
                onChange={(event) => {
                  setForm({ ...form, title: event.target.value });
                  setFormErrors({ ...formErrors, title: "" });
                }}
              />
            </FormField>

            <FormField
              label="Description"
              htmlFor="service-description"
              error={formErrors.description}
            >
              <textarea
                id="service-description"
                className="dash-input dash-textarea"
                rows="3"
                value={form.description}
                onChange={(event) => {
                  setForm({ ...form, description: event.target.value });
                  setFormErrors({ ...formErrors, description: "" });
                }}
              />
            </FormField>

            <div className="dash-form-actions">
              <button
                type="submit"
                className="dash-btn dash-btn--primary"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save service"}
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

        {servicesPage.cards.length === 0 ? (
          <EmptyState
            title="No services yet"
            message="Add your first service to show it on the website."
          />
        ) : (
          <div className="dash-card-grid">
            {servicesPage.cards.map((card, index) => (
              <motion.article
                className="dash-mini-card"
                key={`service-${index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={{ y: -12 }}
              >
                <div className="dash-mini-card__top">
                  <span className="dash-mini-card__badge">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="dash-mini-card__actions">
                    <button
                      type="button"
                      className="dash-icon-btn"
                      onClick={() => startEdit(index)}
                      aria-label={`Edit ${card.title || "service"}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="dash-icon-btn dash-icon-btn--danger"
                      onClick={() => setConfirmIndex(index)}
                      aria-label={`Delete ${card.title || "service"}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <h3>{card.title || "Untitled service"}</h3>
                <p>{card.description || "No description."}</p>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={confirmIndex !== null}
        title="Delete service"
        message={`Delete "${
          servicesPage.cards[confirmIndex]?.title || "this service"
        }"? This cannot be undone.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmIndex(null)}
      />
    </motion.div>
  );
}

export default ServicesManager;
