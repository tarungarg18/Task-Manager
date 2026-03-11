import { useState } from "react";
import { authApi } from "../api";

const AuthForm = ({ onAuthSuccess }) => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload = {
        email: formData.email.trim(),
        password: formData.password
      };
      if (isRegisterMode) {
        payload.name = formData.name.trim();
      }

      const response = isRegisterMode
        ? await authApi.register(payload)
        : await authApi.login(payload);

      onAuthSuccess(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel auth-panel">
      <h1>{isRegisterMode ? "Create Account" : "Welcome Back"}</h1>
      <p className="muted helper-text">
        {isRegisterMode
          ? "Register to start managing tasks."
          : "Log in to continue."}
      </p>

      <form className="form-grid" onSubmit={onSubmit}>
        {isRegisterMode ? (
          <label htmlFor="name">
            Name
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={onChange}
              required
              maxLength={60}
              placeholder="Your name"
            />
          </label>
        ) : null}

        <label htmlFor="email">
          Email
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            required
            placeholder="you@example.com"
          />
        </label>

        <label htmlFor="password">
          Password
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={onChange}
            required
            minLength={6}
            placeholder="At least 6 characters"
          />
        </label>

        {error ? <p className="error-banner">{error}</p> : null}

        <div className="btn-row">
          <button className="btn primary" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isRegisterMode
                ? "Register"
                : "Log In"}
          </button>
          <button
            className="btn secondary"
            type="button"
            onClick={() => {
              setIsRegisterMode((prev) => !prev);
              setError("");
            }}
            disabled={loading}
          >
            {isRegisterMode ? "Have an account? Login" : "New user? Register"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default AuthForm;
