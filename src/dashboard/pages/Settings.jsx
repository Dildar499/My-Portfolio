import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import FormField from "../components/FormField";
import Loader from "../components/Loader";
import { useToast } from "../components/Toast";
import { homeApi } from "../services/api";

const fallbackContact = {
  heading: "I Want To Hear From You",
  address: "Azaan City, Sahiwal",
  addressLink: "https://maps.app.goo.gl/aeCFerfHN9EBR9DeA",
  email: "webtech754@gmail.com",
  whatsapp: "+92-326650403-5",
  whatsappLink: "https://wa.me/923266504035",
};

const isUrl = (value) => {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
};

function Settings() {
  const { showToast } = useToast();
  const [form, setForm] = useState(fallbackContact);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const data = await homeApi.get();
        const contact =
          data?.contact && typeof data.contact === "object"
            ? data.contact
            : {};

        if (active) {
          setForm({
            heading: contact.heading || fallbackContact.heading,
            address: contact.address || fallbackContact.address,
            addressLink: contact.addressLink || fallbackContact.addressLink,
            email: contact.email || fallbackContact.email,
            whatsapp: contact.whatsapp || fallbackContact.whatsapp,
            whatsappLink: contact.whatsappLink || fallbackContact.whatsappLink,
          });
        }
      } catch (error) {
        if (active) {
          showToast(error.message || "Could not load settings", "error");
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

  const validate = () => {
    const nextErrors = {};

    if (!form.heading.trim()) nextErrors.heading = "Heading is required";
    if (!form.address.trim()) nextErrors.address = "Address is required";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email";
    }
    if (!form.whatsapp.trim()) nextErrors.whatsapp = "WhatsApp is required";
    if (form.addressLink && !isUrl(form.addressLink)) {
      nextErrors.addressLink = "Enter a valid URL";
    }
    if (form.whatsappLink && !isUrl(form.whatsappLink)) {
      nextErrors.whatsappLink = "Enter a valid URL";
    }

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
        contact: {
          heading: form.heading.trim(),
          address: form.address.trim(),
          addressLink: form.addressLink.trim(),
          email: form.email.trim(),
          whatsapp: form.whatsapp.trim(),
          whatsappLink: form.whatsappLink.trim(),
        },
      });
      showToast("Settings saved successfully");
    } catch (error) {
      showToast(error.message || "Could not save settings", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader label="Loading settings..." />;
  }

  return (
    <motion.div
      className="dash-page"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <form
        className="dash-card dash-card--pad"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="dash-section-head">
          <div>
            <h2>Site &amp; contact settings</h2>
            <p>These details appear on the public contact page.</p>
          </div>
        </div>

        <div className="dash-form-grid">
          <FormField
            label="Contact heading"
            htmlFor="settings-heading"
            error={errors.heading}
            className="dash-span-2"
          >
            <input
              id="settings-heading"
              className="dash-input"
              value={form.heading}
              onChange={(event) => handleChange("heading", event.target.value)}
            />
          </FormField>

          <FormField
            label="Address"
            htmlFor="settings-address"
            error={errors.address}
          >
            <input
              id="settings-address"
              className="dash-input"
              value={form.address}
              onChange={(event) => handleChange("address", event.target.value)}
            />
          </FormField>

          <FormField
            label="Map link"
            htmlFor="settings-address-link"
            error={errors.addressLink}
          >
            <input
              id="settings-address-link"
              className="dash-input"
              type="url"
              value={form.addressLink}
              onChange={(event) =>
                handleChange("addressLink", event.target.value)
              }
            />
          </FormField>

          <FormField
            label="Email"
            htmlFor="settings-email"
            error={errors.email}
          >
            <input
              id="settings-email"
              className="dash-input"
              type="email"
              value={form.email}
              onChange={(event) => handleChange("email", event.target.value)}
            />
          </FormField>

          <FormField
            label="WhatsApp number"
            htmlFor="settings-whatsapp"
            error={errors.whatsapp}
          >
            <input
              id="settings-whatsapp"
              className="dash-input"
              value={form.whatsapp}
              onChange={(event) => handleChange("whatsapp", event.target.value)}
            />
          </FormField>

          <FormField
            label="WhatsApp link"
            htmlFor="settings-whatsapp-link"
            error={errors.whatsappLink}
            className="dash-span-2"
          >
            <input
              id="settings-whatsapp-link"
              className="dash-input"
              type="url"
              value={form.whatsappLink}
              onChange={(event) =>
                handleChange("whatsappLink", event.target.value)
              }
            />
          </FormField>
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
            {saving ? "Saving..." : "Save Settings"}
          </InteractiveHoverButton>
        </div>

        <p className="dash-footnote">
          Social links are currently defined in the public navbar and footer
          components.
        </p>
      </form>
    </motion.div>
  );
}

export default Settings;
