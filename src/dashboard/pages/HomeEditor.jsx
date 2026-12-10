import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import { useToast } from "../components/Toast";
import { homeApi } from "../services/api";

const defaultFeatures = [
  {
    title: "MongoDB Skillset",
    description:
      "I build and manage MongoDB databases to store application data in a reliable, organized, and scalable way.",
  },
  {
    title: "Creative Mindset",
    description:
      "I bring fresh ideas to every project and turn them into engaging, user-friendly web experiences.",
  },
  {
    title: "Strong Prediction",
    description:
      "I think ahead, anticipate potential challenges, and make thoughtful decisions to keep projects moving forward.",
  },
];

const fallbackHero = {
  greeting: "Hi! I'm",
  name: "Dildar Hussain",
  role: "Frontend Developer | React Developer",
  image: "/pic.png",
  buttonText: "View My Work",
  buttonLink: "/services",
  features: defaultFeatures,
};

function normalizeHero(data = {}) {
  const incoming = Array.isArray(data.features) ? data.features : [];
  const features = defaultFeatures.map((fallback, index) => ({
    title: incoming[index]?.title || fallback.title,
    description: incoming[index]?.description || fallback.description,
  }));

  return {
    greeting: data.greeting || fallbackHero.greeting,
    name: data.name || fallbackHero.name,
    role: data.role || fallbackHero.role,
    image: data.image || fallbackHero.image,
    buttonText: data.buttonText || fallbackHero.buttonText,
    buttonLink: data.buttonLink || fallbackHero.buttonLink,
    features,
  };
}

function HomeEditor() {
  const { showToast } = useToast();
  const [form, setForm] = useState(fallbackHero);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const data = await homeApi.get();
        if (active) setForm(normalizeHero(data || {}));
      } catch (error) {
        if (active) {
          showToast(error.message || "Could not load home page content", "error");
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

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleFeatureChange = (index, field, value) => {
    setForm((current) => ({
      ...current,
      features: current.features.map((feature, featureIndex) =>
        featureIndex === index ? { ...feature, [field]: value } : feature,
      ),
    }));
    setErrors((current) => ({
      ...current,
      [`feature-${index}-${field}`]: "",
    }));
  };

  const validate = () => {
    const nextErrors = {};
    const required = {
      greeting: "Greeting is required",
      name: "Name is required",
      role: "Role is required",
      image: "Image path or URL is required",
      buttonText: "Button text is required",
      buttonLink: "Button link is required",
    };

    Object.entries(required).forEach(([field, message]) => {
      if (!form[field]?.trim()) nextErrors[field] = message;
    });

    form.features.forEach((feature, index) => {
      if (!feature.title?.trim()) {
        nextErrors[`feature-${index}-title`] = "Title is required";
      }
      if (!feature.description?.trim()) {
        nextErrors[`feature-${index}-description`] =
          "Description is required";
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      showToast("Please fix the highlighted fields", "error");
      return;
    }

    setSaving(true);

    try {
      await homeApi.update({
        greeting: form.greeting.trim(),
        name: form.name.trim(),
        role: form.role.trim(),
        image: form.image.trim(),
        buttonText: form.buttonText.trim(),
        buttonLink: form.buttonLink.trim(),
        features: form.features.map((feature) => ({
          title: feature.title.trim(),
          description: feature.description.trim(),
        })),
      });
      showToast("Home page saved successfully");
    } catch (error) {
      showToast(error.message || "Could not save changes", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader label="Loading home page content..." />;
  }

  return (
    <motion.div
      className="dash-page"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="dash-editor-grid">
        <form className="dash-card dash-card--pad" onSubmit={handleSubmit} noValidate>
          <div className="dash-section-head">
            <div>
              <h2>Hero section</h2>
              <p>This is the first thing visitors see.</p>
            </div>
          </div>

          <div className="dash-form-grid">
            <FormField
              label="Greeting"
              htmlFor="hero-greeting"
              error={errors.greeting}
            >
              <input
                id="hero-greeting"
                className="dash-input"
                value={form.greeting}
                onChange={(event) => handleChange("greeting", event.target.value)}
              />
            </FormField>

            <FormField label="Name" htmlFor="hero-name" error={errors.name}>
              <input
                id="hero-name"
                className="dash-input"
                value={form.name}
                onChange={(event) => handleChange("name", event.target.value)}
              />
            </FormField>

            <FormField
              label="Role"
              htmlFor="hero-role"
              error={errors.role}
              className="dash-span-2"
            >
              <input
                id="hero-role"
                className="dash-input"
                value={form.role}
                onChange={(event) => handleChange("role", event.target.value)}
              />
            </FormField>

            <FormField
              label="Image path or URL"
              htmlFor="hero-image"
              error={errors.image}
              hint="/pic.png or https://..."
            >
              <input
                id="hero-image"
                className="dash-input"
                value={form.image}
                onChange={(event) => handleChange("image", event.target.value)}
              />
            </FormField>

            <FormField
              label="Button text"
              htmlFor="hero-button-text"
              error={errors.buttonText}
            >
              <input
                id="hero-button-text"
                className="dash-input"
                value={form.buttonText}
                onChange={(event) =>
                  handleChange("buttonText", event.target.value)
                }
              />
            </FormField>

            <FormField
              label="Button link"
              htmlFor="hero-button-link"
              error={errors.buttonLink}
              hint="/services"
              className="dash-span-2"
            >
              <input
                id="hero-button-link"
                className="dash-input"
                value={form.buttonLink}
                onChange={(event) =>
                  handleChange("buttonLink", event.target.value)
                }
              />
            </FormField>
          </div>

          <div className="dash-section-head dash-section-head--sub">
            <div>
              <h3>Feature cards</h3>
              <p>The three highlights under the hero.</p>
            </div>
          </div>

          <div className="dash-stack">
            {form.features.map((feature, index) => (
              <div className="dash-subcard" key={`feature-${index}`}>
                <h4>Feature {index + 1}</h4>

                <FormField
                  label="Title"
                  htmlFor={`feature-title-${index}`}
                  error={errors[`feature-${index}-title`]}
                >
                  <input
                    id={`feature-title-${index}`}
                    className="dash-input"
                    value={feature.title}
                    onChange={(event) =>
                      handleFeatureChange(index, "title", event.target.value)
                    }
                  />
                </FormField>

                <FormField
                  label="Description"
                  htmlFor={`feature-description-${index}`}
                  error={errors[`feature-${index}-description`]}
                >
                  <textarea
                    id={`feature-description-${index}`}
                    className="dash-input dash-textarea"
                    rows="3"
                    value={feature.description}
                    onChange={(event) =>
                      handleFeatureChange(
                        index,
                        "description",
                        event.target.value,
                      )
                    }
                  />
                </FormField>
              </div>
            ))}
          </div>

          <div className="dash-form-actions">
            <InteractiveHoverButton
              type="submit"
              disabled={saving}
              style={{
                borderRadius: "20px",
                borderColor: "#3b82f6",
                borderWidth: "2px",
                borderStyle: "solid",
              }}
            >
              {saving ? "Saving..." : "Save Changes"}
            </InteractiveHoverButton>
          </div>
        </form>

        <aside className="dash-preview-wrap">
          <div className="dash-preview">
            <p className="dash-preview__label">Live preview</p>

            <motion.div
              className="dash-preview__hero"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                className="dash-preview__image"
                src={form.image || "/pic.png"}
                alt={form.name || "Profile"}
                onError={(event) => {
                  event.currentTarget.src = "/pic.png";
                }}
              />

              <div className="dash-preview__text">
                <span className="dash-preview__greeting">
                  {form.greeting || "Hi! I'm"}
                </span>
                <h2>{form.name || "Your Name"}</h2>
                <p className="dash-preview__role">
                  {form.role || "Your role"}
                </p>
                <span className="dash-preview__button">
                  {form.buttonText || "View My Work"}
                </span>
              </div>
            </motion.div>

            <div className="dash-preview__features">
              {form.features.map((feature, index) => (
                <motion.div
                  className="dash-preview__feature"
                  key={`preview-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <span className="dash-preview__feature-icon">✦</span>
                  <h4>{feature.title || `Feature ${index + 1}`}</h4>
                  <p>{feature.description || "Feature description"}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}

export default HomeEditor;
