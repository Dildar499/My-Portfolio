import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Plus, Trash2 } from "lucide-react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import { useToast } from "../components/Toast";
import { homeApi } from "../services/api";

const emptySkill = { name: "", percentage: 50 };

const emptyPage = {
  heading: "Skills",
  titleLine1: "I Work Hard to Improve My Skills",
  titleLine2: "Regularly",
  items: [],
};

const clampPercentage = (value) =>
  Math.max(0, Math.min(100, Math.round(Number(value) || 0)));

function SkillsManager() {
  const { showToast } = useToast();
  const [skills, setSkills] = useState(emptyPage);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [form, setForm] = useState(emptySkill);
  const [formErrors, setFormErrors] = useState({});
  const [confirmIndex, setConfirmIndex] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const data = await homeApi.get();
        const page =
          data?.skills && typeof data.skills === "object" ? data.skills : {};

        if (active) {
          setSkills({
            heading: page.heading || emptyPage.heading,
            titleLine1: page.titleLine1 || emptyPage.titleLine1,
            titleLine2: page.titleLine2 || emptyPage.titleLine2,
            items: Array.isArray(page.items)
              ? page.items.map((skill) => ({
                  name: skill?.name || "",
                  percentage: clampPercentage(skill?.percentage),
                }))
              : [],
          });
        }
      } catch (error) {
        if (active) {
          showToast(error.message || "Could not load skills", "error");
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

  const persist = async (nextItems, message) => {
    setSaving(true);

    try {
      const nextPage = { ...skills, items: nextItems };
      await homeApi.update({ skills: nextPage });
      setSkills(nextPage);
      showToast(message);
      return true;
    } catch (error) {
      showToast(error.message || "Could not save skills", "error");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setForm(emptySkill);
    setEditingIndex(null);
    setFormOpen(false);
    setFormErrors({});
  };

  const startAdd = () => {
    setForm(emptySkill);
    setEditingIndex(null);
    setFormOpen(true);
    setFormErrors({});
  };

  const startEdit = (index) => {
    const skill = skills.items[index] || emptySkill;
    setForm({
      name: skill.name || "",
      percentage: clampPercentage(skill.percentage),
    });
    setEditingIndex(index);
    setFormOpen(true);
    setFormErrors({});
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Skill name is required";
    if (form.percentage < 0 || form.percentage > 100) {
      nextErrors.percentage = "Percentage must be between 0 and 100";
    }

    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const cleanSkill = {
      name: form.name.trim(),
      percentage: clampPercentage(form.percentage),
    };

    const nextItems =
      editingIndex === null
        ? [...skills.items, cleanSkill]
        : skills.items.map((skill, index) =>
            index === editingIndex ? cleanSkill : skill,
          );

    const saved = await persist(
      nextItems,
      editingIndex === null ? "Skill added" : "Skill updated",
    );

    if (saved) resetForm();
  };

  const handleDelete = async () => {
    if (confirmIndex === null) return;

    setDeleting(true);
    const nextItems = skills.items.filter((_, index) => index !== confirmIndex);
    const saved = await persist(nextItems, "Skill deleted");
    setDeleting(false);

    if (saved) setConfirmIndex(null);
  };

  const handleSaveSection = async () => {
    await persist(skills.items, "Section details saved");
  };

  if (loading) {
    return <Loader label="Loading skills..." />;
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
            <p>Heading and title shown on the public skills page.</p>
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
          <FormField label="Heading" htmlFor="skills-heading">
            <input
              id="skills-heading"
              className="dash-input"
              value={skills.heading}
              onChange={(event) =>
                setSkills((current) => ({
                  ...current,
                  heading: event.target.value,
                }))
              }
            />
          </FormField>

          <FormField label="Title line 1" htmlFor="skills-title-1">
            <input
              id="skills-title-1"
              className="dash-input"
              value={skills.titleLine1}
              onChange={(event) =>
                setSkills((current) => ({
                  ...current,
                  titleLine1: event.target.value,
                }))
              }
            />
          </FormField>

          <FormField
            label="Title line 2"
            htmlFor="skills-title-2"
            className="dash-span-2"
          >
            <input
              id="skills-title-2"
              className="dash-input"
              value={skills.titleLine2}
              onChange={(event) =>
                setSkills((current) => ({
                  ...current,
                  titleLine2: event.target.value,
                }))
              }
            />
          </FormField>
        </div>
      </section>

      <section className="dash-card dash-card--pad">
        <div className="dash-section-head">
          <div>
            <h2>Skills</h2>
            <p>
              {skills.items.length} skill
              {skills.items.length === 1 ? "" : "s"} shown on the website.
            </p>
          </div>
          <button
            type="button"
            className="dash-btn dash-btn--primary"
            onClick={startAdd}
          >
            <Plus size={16} /> Add skill
          </button>
        </div>

        {formOpen && (
          <form
            className="dash-subcard dash-form"
            onSubmit={handleFormSubmit}
            noValidate
          >
            <h4>{editingIndex === null ? "New skill" : "Edit skill"}</h4>

            <div className="dash-form-grid">
              <FormField
                label="Skill name"
                htmlFor="skill-name"
                error={formErrors.name}
              >
                <input
                  id="skill-name"
                  className="dash-input"
                  value={form.name}
                  onChange={(event) => {
                    setForm({ ...form, name: event.target.value });
                    setFormErrors({ ...formErrors, name: "" });
                  }}
                  placeholder="e.g. React"
                />
              </FormField>

              <FormField
                label={`Proficiency — ${form.percentage}%`}
                htmlFor="skill-percentage"
                error={formErrors.percentage}
              >
                <div className="dash-range-wrap">
                  <input
                    id="skill-percentage"
                    className="dash-range"
                    type="range"
                    min="0"
                    max="100"
                    value={form.percentage}
                    onChange={(event) => {
                      setForm({
                        ...form,
                        percentage: clampPercentage(event.target.value),
                      });
                      setFormErrors({ ...formErrors, percentage: "" });
                    }}
                  />
                  <input
                    className="dash-input dash-number"
                    type="number"
                    min="0"
                    max="100"
                    aria-label="Skill percentage"
                    value={form.percentage}
                    onChange={(event) => {
                      setForm({
                        ...form,
                        percentage: clampPercentage(event.target.value),
                      });
                      setFormErrors({ ...formErrors, percentage: "" });
                    }}
                  />
                </div>
              </FormField>
            </div>

            <div className="dash-form-actions">
              <button
                type="submit"
                className="dash-btn dash-btn--primary"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save skill"}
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

        {skills.items.length === 0 ? (
          <EmptyState
            title="No skills yet"
            message="Add your first skill to show it on the website."
          />
        ) : (
          <div className="dash-card-grid">
            {skills.items.map((skill, index) => (
              <motion.article
                className="dash-mini-card"
                key={`skill-${index}`}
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
                      aria-label={`Edit ${skill.name || "skill"}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="dash-icon-btn dash-icon-btn--danger"
                      onClick={() => setConfirmIndex(index)}
                      aria-label={`Delete ${skill.name || "skill"}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="dash-skill-head">
                  <h3>{skill.name || "Untitled skill"}</h3>
                  <span className="dash-skill-percent">
                    {skill.percentage}%
                  </span>
                </div>

                <div className="dash-skill-meter" aria-hidden="true">
                  <span style={{ width: `${skill.percentage}%` }} />
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={confirmIndex !== null}
        title="Delete skill"
        message={`Delete "${
          skills.items[confirmIndex]?.name || "this skill"
        }"? This cannot be undone.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmIndex(null)}
      />
    </motion.div>
  );
}

export default SkillsManager;
