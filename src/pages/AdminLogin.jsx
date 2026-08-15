import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://portfolio-backend-bmk8.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      console.log("Login response:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid username or password"
        );
      }

      // Save JWT
      localStorage.setItem("adminToken", data.token);

      // Save admin username
      localStorage.setItem(
        "adminUsername",
        data.username
      );

      console.log("JWT saved successfully");

      // Navigate to admin messages
      navigate("/admin/messages", {
        replace: true,
      });

    } catch (error) {
      console.error("Login error:", error);

      setError(
        error.message ||
          "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">

      <div className="admin-login-card">

        {/* Logo */}
        <div className="admin-logo">
          SC
        </div>

        <h1>Admin Login</h1>

        <p className="admin-subtitle">
          Access your portfolio messages
        </p>

        <form onSubmit={handleLogin}>

          {/* Username */}
          <div className="admin-input-group">

            <label>
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              autoComplete="username"
              required
            />

          </div>

          {/* Password */}
          <div className="admin-input-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="current-password"
              required
            />

          </div>

          {/* Error */}
          {error && (
            <p className="admin-error">
              {error}
            </p>
          )}

          {/* Login button */}
          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Login"}
          </button>

        </form>

        {/* Back */}
        <button
          type="button"
          className="back-home"
          onClick={() => navigate("/")}
        >
          ← Back to Portfolio
        </button>

      </div>

    </div>
  );
}

export default AdminLogin;