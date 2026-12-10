import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCheck, Mail, Trash2 } from "lucide-react";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import { useToast } from "../components/Toast";
import { messagesApi } from "../services/api";

const formatDate = (value) => {
  if (!value) return "Unknown date";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function Messages() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [markingId, setMarkingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await messagesApi.list();
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Could not load messages");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const unreadCount = useMemo(
    () => messages.filter((message) => !message?.read).length,
    [messages],
  );

  const selected = useMemo(
    () => messages.find((message) => message?._id === selectedId) || null,
    [messages, selectedId],
  );

  const handleMarkRead = async (id) => {
    setMarkingId(id);

    try {
      await messagesApi.markRead(id);
      setMessages((current) =>
        current.map((message) =>
          message?._id === id ? { ...message, read: true } : message,
        ),
      );
      showToast("Message marked as read");
    } catch (err) {
      showToast(err.message || "Could not update message", "error");
    } finally {
      setMarkingId(null);
    }
  };

  const handleDelete = async () => {
    if (!confirmId) return;

    setDeleting(true);

    try {
      await messagesApi.remove(confirmId);
      setMessages((current) =>
        current.filter((message) => message?._id !== confirmId),
      );
      showToast("Message deleted");
      if (selectedId === confirmId) setSelectedId(null);
      setConfirmId(null);
    } catch (err) {
      showToast(err.message || "Could not delete message", "error");
    } finally {
      setDeleting(false);
    }
  };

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
            <h2>Inbox</h2>
            <p>
              {messages.length} message{messages.length === 1 ? "" : "s"} ·{" "}
              {unreadCount} unread
            </p>
          </div>
          <button
            type="button"
            className="dash-btn dash-btn--ghost"
            onClick={load}
            disabled={loading}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <Loader label="Loading messages..." />
        ) : error ? (
          <div className="dash-alert dash-alert--error">{error}</div>
        ) : messages.length === 0 ? (
          <EmptyState
            title="No messages yet"
            message="Messages submitted through your contact form will appear here."
          />
        ) : (
          <div className="dash-message-list">
            {messages.map((message) => (
              <motion.button
                type="button"
                key={message._id}
                className={`dash-message ${
                  message.read ? "" : "is-unread"
                }`}
                onClick={() => setSelectedId(message._id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35 }}
              >
                <span className="dash-message__avatar">
                  {(message.name || "?").slice(0, 1).toUpperCase()}
                </span>

                <span className="dash-message__body">
                  <span className="dash-message__row">
                    <strong>{message.name || "Unknown sender"}</strong>
                    {!message.read && (
                      <span className="dash-badge dash-badge--accent">
                        New
                      </span>
                    )}
                  </span>
                  <span className="dash-message__subject">
                    {message.subject || "(No subject)"}
                  </span>
                  <span className="dash-message__preview">
                    {message.message || ""}
                  </span>
                </span>

                <span className="dash-message__date">
                  {formatDate(message.createdAt)}
                </span>
              </motion.button>
            ))}
          </div>
        )}
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="dash-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              className="dash-modal dash-modal--wide"
              role="dialog"
              aria-modal="true"
              aria-label="Message details"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="dash-message-detail__head">
                <div>
                  <h3>{selected.subject || "(No subject)"}</h3>
                  <p className="dash-muted">
                    From {selected.name || "Unknown"}{" "}
                    <a href={`mailto:${selected.email || ""}`}>
                      {selected.email || ""}
                    </a>
                  </p>
                </div>
                <span className="dash-muted">
                  {formatDate(selected.createdAt)}
                </span>
              </div>

              {selected.phone && (
                <p className="dash-muted">Phone: {selected.phone}</p>
              )}

              <div className="dash-message-detail__body">
                {selected.message || "No message content."}
              </div>

              <div className="dash-modal__actions">
                {!selected.read && (
                  <button
                    type="button"
                    className="dash-btn dash-btn--ghost"
                    onClick={() => handleMarkRead(selected._id)}
                    disabled={markingId === selected._id}
                  >
                    <CheckCheck size={15} />
                    {markingId === selected._id ? "Updating..." : "Mark read"}
                  </button>
                )}
                <button
                  type="button"
                  className="dash-btn dash-btn--danger"
                  onClick={() => setConfirmId(selected._id)}
                >
                  <Trash2 size={15} /> Delete
                </button>
                <button
                  type="button"
                  className="dash-btn dash-btn--ghost"
                  onClick={() => setSelectedId(null)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={confirmId !== null}
        title="Delete message"
        message="Delete this message permanently?"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmId(null)}
      />

      {!loading && !error && messages.length > 0 && (
        <p className="dash-footnote">
          <Mail size={14} /> Messages are submitted from the public contact
          form.
        </p>
      )}
    </motion.div>
  );
}

export default Messages;
