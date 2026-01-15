// src/pages/SearchAssets.js
import React, { useState } from "react";
import { Link } from "react-router-dom";

const COLORS = {
  pageBgTop: "#f6e4cf",
  pageBgBottom: "#f0d4b3",
  cardBg: "#fffaf3",
  darkText: "#2b1b1b",
  midText: "#5b4634",
  mutedText: "#8b7762",
  statCardBg: "#4a3324",
  accent: "#b97a3c",
  accentSoft: "#e5c29a",
  pillBg: "#f5e3cf",
  validated: "#daf3d9",
  pending: "#ffe6cc"
};

const wrapperStyle = {
  maxWidth: 1040,
  width: "100%",
  margin: "0 auto",
  padding: "2rem 1rem"
};

const cardStyle = {
  backgroundColor: COLORS.cardBg,
  borderRadius: 18,
  padding: "1.6rem 1.7rem",
  boxShadow: "0 20px 45px rgba(0,0,0,0.06)",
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
  marginBottom: "1.1rem"
};

const searchRow = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 2.2fr) minmax(0, 1.1fr) minmax(0, 1.1fr)",
  gap: "0.9rem",
  marginBottom: "1rem"
};

const searchInput = {
  width: "100%",
  padding: "0.55rem 0.75rem",
  borderRadius: 999,
  border: "1px solid #e2cdb0",
  fontSize: "0.9rem",
  outline: "none",
  backgroundColor: "#fffdf8"
};

const selectStyle = {
  width: "100%",
  padding: "0.55rem 0.75rem",
  borderRadius: 999,
  border: "1px solid #e2cdb0",
  fontSize: "0.85rem",
  outline: "none",
  backgroundColor: "#fffdf8"
};

const helperText = {
  fontSize: "0.78rem",
  color: COLORS.mutedText,
  marginBottom: "0.4rem"
};

const resultsMeta = {
  fontSize: "0.82rem",
  color: COLORS.mutedText,
  marginBottom: "0.6rem"
};

const listStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "0.75rem",
  marginTop: "0.2rem"
};

const resultCard = {
  backgroundColor: "#fffdf8",
  borderRadius: 16,
  padding: "0.9rem 1rem",
  border: "1px solid #f0dcc3",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "0.9rem"
};

const titleStyle = {
  fontSize: "0.98rem",
  fontWeight: 600,
  color: COLORS.darkText,
  marginBottom: "0.15rem"
};

const pillRow = {
  display: "flex",
  flexWrap: "wrap",
  gap: "0.35rem",
  marginTop: "0.25rem"
};

const typePill = {
  padding: "0.1rem 0.55rem",
  borderRadius: 999,
  backgroundColor: COLORS.pillBg,
  border: "1px solid rgba(185,122,60,0.35)",
  fontSize: "0.72rem",
  color: COLORS.midText
};

const statusPill = (status) => ({
  padding: "0.1rem 0.6rem",
  borderRadius: 999,
  fontSize: "0.72rem",
  fontWeight: 600,
  backgroundColor:
    status === "Validated" ? COLORS.validated : COLORS.pending,
  color: status === "Validated" ? "#155724" : "#8b4500"
});

const tagPill = {
  padding: "0.08rem 0.45rem",
  borderRadius: 999,
  backgroundColor: "#f5e7d5",
  fontSize: "0.7rem",
  color: COLORS.midText
};

const rightCol = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end",
  gap: "0.35rem"
};

const viewLink = {
  fontSize: "0.8rem",
  color: COLORS.accent,
  textDecoration: "none",
  fontWeight: 600
};

const smallMeta = {
  fontSize: "0.78rem",
  color: COLORS.mutedText,
  textAlign: "right"
};

export default function SearchAssets() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // mock data aligned with your DKN case study
  const [assets] = useState([
    {
      id: 1,
      title: "Project onboarding template",
      type: "Template",
      status: "Validated",
      owner: "Alex (creator)",
      rating: 4.7,
      tags: ["onboarding", "new starters", "template"]
    },
    {
      id: 2,
      title: "Release checklist – web rollout",
      type: "Checklist",
      status: "Validated",
      owner: "Project Gamma team",
      rating: 4.9,
      tags: ["release", "quality", "checklist"]
    },
    {
      id: 3,
      title: "Lessons learned – Alpha pilot",
      type: "Lessons learned",
      status: "Pending",
      owner: "Delivery squad",
      rating: 4.1,
      tags: ["lessons", "risk", "handover"]
    },
    {
      id: 4,
      title: "Research report – discovery phase",
      type: "Report",
      status: "Validated",
      owner: "HCI research team",
      rating: 4.5,
      tags: ["research", "discovery", "insights"]
    },
    {
      id: 5,
      title: "Stakeholder mapping template",
      type: "Template",
      status: "Pending",
      owner: "UX practice",
      rating: 4.2,
      tags: ["stakeholders", "planning", "template"]
    }
  ]);

  const filteredAssets = assets.filter((asset) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === "" ||
      asset.title.toLowerCase().includes(q) ||
      asset.tags.some((t) => t.toLowerCase().includes(q));

    const matchesType =
      typeFilter === "All" || asset.type === typeFilter;

    const matchesStatus =
      statusFilter === "All" || asset.status === statusFilter;

    return matchesQuery && matchesType && matchesStatus;
  }); // standard React filter pattern used in search components.[web:493]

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
          <h1 style={heading}>Search assets</h1>
          <p style={subText}>
            Find validated templates, checklists, reports, and lessons from
            across the organisation.
          </p>

          <div style={helperText}>
            Results update as you type. Search by title or keywords such as
            “onboarding”, “release”, or “lessons”.
          </div>

          {/* search + filters */}
          <div className="search-row">

            <input
              type="text"
              placeholder="Search by title or tag..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={searchInput}
            />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={selectStyle}
            >
              <option value="All">All types</option>
              <option value="Template">Template</option>
              <option value="Checklist">Checklist</option>
              <option value="Report">Report</option>
              <option value="Lessons learned">Lessons learned</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={selectStyle}
            >
              <option value="All">All statuses</option>
              <option value="Validated">Validated only</option>
              <option value="Pending">Pending review</option>
            </select>
          </div>

          <div style={resultsMeta}>
            Showing {filteredAssets.length} of {assets.length} assets
          </div>

          {/* results list */}
          <div style={listStyle}>
            {filteredAssets.map((asset) => (
              <div key={asset.id} style={resultCard}>
                <div>
                  <div style={titleStyle}>{asset.title}</div>
                  <div style={{ fontSize: "0.82rem", color: COLORS.midText }}>
                    Owned by {asset.owner}
                  </div>
                  <div style={pillRow}>
                    <span style={typePill}>{asset.type}</span>
                    <span style={statusPill(asset.status)}>
                      {asset.status}
                    </span>
                    {asset.tags.map((tag) => (
                      <span key={tag} style={tagPill}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={rightCol}>
                  <Link to={`/asset/${asset.id}`} style={viewLink}>
  View details
</Link>

                  <div style={smallMeta}>
                    Rating: {asset.rating.toFixed(1)} ★
                    <br />
                    Last updated: sample data
                  </div>
                </div>
              </div>
            ))}

            {filteredAssets.length === 0 && (
              <div style={{ fontSize: "0.85rem", color: COLORS.mutedText }}>
                No assets match that search yet. Try a different keyword or type
                filter.
              </div>
            )}
          </div>

          <div
            style={{
              marginTop: "1.4rem",
              fontSize: "0.8rem",
              color: COLORS.mutedText
            }}
          >
            <Link to="/dashboard" style={{ color: COLORS.accent }}>
              ← Back to dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
