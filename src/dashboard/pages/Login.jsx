import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import { authApi } from "../services/api";
import { isAuthenticated, saveSession } from "../services/auth";
import "../styles/dashboard.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await authApi.login(email.trim(), password);
      saveSession(data.token, data.user);
      const destination = location.state?.from || "/dashboard";
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-shell dash-login-shell">
      <motion.div
        className="dash-login"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="dash-login__card">
          <div className="dash-login__brand">
            <span className="dash-brand__dot" />
            <span>
              Dildar<span className="dash-brand__accent">Panel.</span>
            </span>
          </div>

          <h1>Admin sign in</h1>
          <p>Sign in to manage your portfolio content.</p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="dash-field">
              <label htmlFor="login-email">Email</label>
              <div className="dash-input-wrap">
                <Mail size={16} />
                <input
                  id="login-email"
                  className="dash-input"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="dash-field">
              <label htmlFor="login-password">Password</label>
              <div className="dash-input-wrap">
                <Lock size={16} />
                <input
                  id="login-password"
                  className="dash-input"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="dash-alert dash-alert--error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="dash-btn dash-btn--primary dash-login__submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
