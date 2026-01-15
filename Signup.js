import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("creator");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // later: replace this with a real POST /api/signup call
    const fakeUser = { name, role };

    setMsg(`Welcome, ${fakeUser.name}. Signed up as ${fakeUser.role}.`);
    setTimeout(() => {
      // after a short delay, send them to login
      navigate("/login");
    }, 900);
  }

  const wrapperStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1.5rem",
    background:
      "radial-gradient(circle at 0% 0%, #3b2415 0, #120a08 40%, #050302 100%)",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: 420,
    background:
      "linear-gradient(135deg, rgba(34, 22, 13, 0.96), rgba(18, 10, 6, 0.98))",
    borderRadius: 18,
    padding: "2rem 1.75rem",
    boxShadow: "0 22px 50px rgba(0, 0, 0, 0.8)",
    boxSizing: "border-box",
    border: "1px solid rgba(200, 162, 122, 0.45)",
    color: "#fdf7ee",
  };

  const headingStyle = {
    margin: 0,
    marginBottom: "0.35rem",
    fontSize: "1.7rem",
    fontWeight: 600,
    letterSpacing: "0.03em",
  };

  const subTitleStyle = {
    margin: 0,
    marginBottom: "1.6rem",
    fontSize: "0.9rem",
    color: "#d3bfa4",
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "#d3bfa4",
    marginBottom: "0.35rem",
  };

  const inputStyle = {
    width: "100%",
    padding: "0.65rem 0.8rem",
    borderRadius: 10,
    border: "1px solid rgba(244, 228, 207, 0.22)",
    backgroundColor: "rgba(8, 5, 3, 0.96)",
    color: "#fdf7ee",
    fontSize: "0.95rem",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "1.1rem",
  };

  const buttonStyle = {
    width: "100%",
    padding: "0.75rem 0.9rem",
    borderRadius: 999,
    border: "none",
    background:
      "linear-gradient(135deg, #c8a27a 0%, #f4e4cf 45%, #c8a27a 100%)",
    color: "#1b1008",
    fontWeight: 600,
    fontSize: "0.96rem",
    cursor: "pointer",
    boxShadow: "0 10px 24px rgba(200, 162, 122, 0.4)",
    marginTop: "0.2rem",
  };

  const footerStyle = {
    marginTop: "1.25rem",
    fontSize: "0.82rem",
    color: "#d3bfa4",
    textAlign: "center",
  };

  const linkStyle = {
    color: "#f4e4cf",
    fontWeight: 500,
    textDecoration: "underline",
  };

  const msgStyle = {
    marginTop: "0.8rem",
    fontSize: "0.8rem",
    color: "#22c55e",
  };

  return (
    <div style={wrapperStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Create your DKN account</h2>
        <p style={subTitleStyle}>
          Join the Digital Knowledge Network as a creator, champion, or
          consumer.
        </p>

        <form onSubmit={handleSubmit} autoComplete="off">
          <label>
            <span style={labelStyle}>Your name</span>
            <input
              style={inputStyle}
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            <span style={labelStyle}>Role</span>
            <select
              style={inputStyle}
              value={role}
              onChange={e => setRole(e.target.value)}
            >
              <option value="creator">Knowledge Creator</option>
              <option value="champion">Knowledge Champion</option>
              <option value="consumer">Knowledge Consumer</option>
            </select>
          </label>

          <button type="submit" style={buttonStyle}>
            Sign up
          </button>
        </form>

        {msg && <p style={msgStyle}>{msg}</p>}

        <p style={footerStyle}>
          Already have an account?{" "}
          <Link to="/login" style={linkStyle}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
