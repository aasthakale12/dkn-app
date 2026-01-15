// src/pages/UploadAsset.js
import React, { useState } from "react";
import { Link } from "react-router-dom";

const COLORS = {
  pageBgTop: "#f6e4cf",
  pageBgBottom: "#f0d4b3",
  cardBg: "#fffaf3",
  darkText: "#2b1b1b",
  midText: "#5b4634",
  mutedText: "#8b7762",
  accent: "#b97a3c",
  accentSoft: "#e5c29a",
  pillBg: "#f5e3cf"
};

const wrapperStyle = {
  maxWidth: 720,
  width: "100%",
  margin: "0 auto",
  padding: "2rem 1rem"
};

const cardStyle = {
  backgroundColor: COLORS.cardBg,
  borderRadius: 18,
  padding: "1.7rem 1.8rem",
  boxShadow: "0 18px 40px rgba(0,0,0,0.08)",
  border: "1px solid rgba(185,122,60,0.2)",
  boxSizing: "border-box"
};

const heading = {
  fontFamily: "var(--font-heading)",
  fontSize: "1.5rem",
  marginBottom: "0.3rem",
  color: COLORS.darkText
};

const subText = {
  fontSize: "0.9rem",
  color: COLORS.midText,
  marginBottom: "1.2rem"
};

const formGrid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "1rem"
};

const fullWidth = { gridColumn: "1 / -1" };

const labelStyle = {
  fontSize: "0.8rem",
  fontWeight: 600,
  color: COLORS.midText,
  marginBottom: "0.25rem"
};

const inputStyle = {
  width: "100%",
  padding: "0.55rem 0.7rem",
  borderRadius: 10,
  border: "1px solid #e2cdb0",
  fontSize: "0.9rem",
  outline: "none",
  backgroundColor: "#fffdf8"
};

const textareaStyle = {
  ...inputStyle,
  minHeight: 90,
  resize: "vertical"
};

const selectStyle = {
  ...inputStyle,
  backgroundColor: "#fffdf8"
};

const helperText = {
  fontSize: "0.76rem",
  color: COLORS.mutedText,
  marginTop: "0.2rem"
};

const uploadBox = {
  ...inputStyle,
  borderStyle: "dashed",
  borderWidth: 2,
  borderColor: "#e2cdb0",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  cursor: "pointer",
  background:
    "linear-gradient(to right, rgba(255,250,243,0.9), rgba(249,236,216,0.9))"
};

const buttonRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "1.3rem",
  gap: "0.8rem",
  flexWrap: "wrap"
};

const primaryButton = {
  padding: "0.6rem 1.3rem",
  borderRadius: 999,
  border: "none",
  backgroundColor: COLORS.accent,
  color: "#fffdf8",
  fontSize: "0.9rem",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: "0 10px 24px rgba(0,0,0,0.25)"
};

const secondaryButton = {
  padding: "0.55rem 1.1rem",
  borderRadius: 999,
  border: "1px solid rgba(185,122,60,0.35)",
  backgroundColor: "transparent",
  color: COLORS.midText,
  fontSize: "0.85rem",
  fontWeight: 500,
  cursor: "pointer"
};

const statusBadge = (color) => ({
  padding: "0.15rem 0.6rem",
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 500,
  backgroundColor: color === "success" ? "#d0f2d3" : "#ffe6cc",
  color: color === "success" ? "#155724" : "#8b4500"
});

export default function UploadAsset() {
  const [form, setForm] = useState({
    title: "",
    summary: "",
    type: "Template",
    project: "",
    tags: "",
    fileName: ""
  });
  const [status, setStatus] = useState("idle"); // idle | saving | submitted

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    setForm((prev) => ({ ...prev, fileName: file ? file.name : "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitted");
    // For coursework this can stay front‑end only: send to backend later if needed.
  }

  function handleDraft(e) {
    e.preventDefault();
    setStatus("saving");
    setTimeout(() => setStatus("idle"), 800); // fake a quick save
  }

  const isValid = form.title.trim() && form.summary.trim();

  return (
    <div
      style={{
        minHeight: "100vh",
        margin: 0,
        background: `linear-gradient(${COLORS.pageBgTop}, ${COLORS.pageBgBottom})`,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start"
      }}
    >
      <div style={wrapperStyle}>
        <div style={cardStyle}>
          <h1 style={heading}>Upload a new asset</h1>
          <p style={subText}>
            Capture templates, checklists, reports, and lessons so they can be
            reviewed by champions and reused across projects.
          </p>

          {status === "submitted" && (
            <div style={{ marginBottom: "1rem" }}>
              <span style={statusBadge("success")}>
                Sent to champions for review
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={formGrid}>
              <div style={fullWidth}>
                <label style={labelStyle} htmlFor="title">
                  Asset title *
                </label>
                <input
                  id="title"
                  name="title"
                  style={inputStyle}
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Project onboarding template"
                />
                <div style={helperText}>
                  Choose a clear name someone could search for.
                </div>
              </div>

              <div style={fullWidth}>
                <label style={labelStyle} htmlFor="summary">
                  Short description *
                </label>
                <textarea
                  id="summary"
                  name="summary"
                  style={textareaStyle}
                  value={form.summary}
                  onChange={handleChange}
                  placeholder="What is this asset for? When should someone use it?"
                />
              </div>

              <div>
                <label style={labelStyle} htmlFor="type">
                  Asset type
                </label>
                <select
                  id="type"
                  name="type"
                  style={selectStyle}
                  value={form.type}
                  onChange={handleChange}
                >
                  <option>Template</option>
                  <option>Checklist</option>
                  <option>Report</option>
                  <option>Lessons learned</option>
                  <option>Other</option>
                </select>
                <div style={helperText}>
                  Helps consumers filter and compare similar assets.
                </div>
              </div>

              <div>
                <label style={labelStyle} htmlFor="project">
                  Project / team
                </label>
                <input
                  id="project"
                  name="project"
                  style={inputStyle}
                  value={form.project}
                  onChange={handleChange}
                  placeholder="e.g. Alpha rollout, HCI course project"
                />
              </div>

              <div style={fullWidth}>
                <label style={labelStyle} htmlFor="tags">
                  Tags
                </label>
                <input
                  id="tags"
                  name="tags"
                  style={inputStyle}
                  value={form.tags}
                  onChange={handleChange}
                  placeholder="e.g. onboarding, planning, risk"
                />
                <div style={helperText}>
                  Add 2–4 keywords you expect people to search for.
                </div>
              </div>

              <div style={fullWidth}>
                <label style={labelStyle}>Attach file (optional)</label>
                <label style={uploadBox}>
                  <span style={{ fontSize: "0.85rem", color: COLORS.midText }}>
                    {form.fileName || "Choose a file from your device"}
                  </span>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      color: COLORS.accent,
                      fontWeight: 600
                    }}
                  >
                    Browse
                  </span>
                  <input
                    type="file"
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />
                </label>
                <div style={helperText}>
                  For the prototype this stays on your device; you can wire it
                  to the backend later.
                </div>
              </div>
            </div>

            <div style={buttonRow}>
              <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                <button
                  type="submit"
                  style={primaryButton}
                  disabled={!isValid}
                >
                  Submit for review
                </button>
                <button style={secondaryButton} onClick={handleDraft}>
                  Save draft
                </button>
              </div>

              <span
                style={{
                  fontSize: "0.8rem",
                  color: COLORS.mutedText
                }}
              >
                <Link to="/dashboard" style={{ color: COLORS.accent }}>
                  Back to dashboard
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
