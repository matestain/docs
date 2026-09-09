import { useState } from "react";

const pillars = [
  {
    id: "identidad",
    label: "01 — IDENTITY",
    subtitle: "Who you are",
    color: "#C8A96E",
    status: "solid",
    statusLabel: "Solid",
    description: "The company's reason for existing. Everything else anchors here.",
    items: [
      { name: "Mission / Vision / Values", status: "done" },
      { name: "Value proposition (engineering + SaaS)", status: "done" },
      { name: "Market positioning", status: "partial" },
      { name: "Name, visual brand, communication tone", status: "partial" },
      { name: "Foundational document (company.md)", status: "todo" },
    ],
  },
  {
    id: "operaciones",
    label: "02 — OPERATIONS",
    subtitle: "How you work",
    color: "#6E9EC8",
    status: "partial",
    statusLabel: "Partial",
    description: "The processes that run the company day to day, without depending on your memory.",
    items: [
      { name: "Project onboarding workflow", status: "partial" },
      { name: "29 project templates", status: "wip" },
      { name: "Technical and coding standards", status: "done" },
      { name: "Version control and repo management (Git)", status: "done" },
      { name: "QA and delivery workflow", status: "todo" },
      { name: "Time and priority management (SoloDev)", status: "todo" },
    ],
  },
  {
    id: "comercial",
    label: "03 — COMMERCIAL",
    subtitle: "How you sell",
    color: "#C86E6E",
    status: "weak",
    statusLabel: "Thin",
    description: "The revenue engine. Without this being solid, a technically perfect company doesn't scale.",
    items: [
      { name: "Pricing structure and logic", status: "partial" },
      { name: "Automatable quoting model", status: "todo" },
      { name: "Lead pipeline and follow-up", status: "todo" },
      { name: "Commercial proposal template", status: "done" },
      { name: "Base contracting terms", status: "todo" },
      { name: "Acquisition strategy (how you find clients)", status: "todo" },
    ],
  },
  {
    id: "legal-admin",
    label: "04 — LEGAL & ADMIN",
    subtitle: "How you protect yourself",
    color: "#8EC86E",
    status: "weak",
    statusLabel: "Thin",
    description: "The legal and financial skeleton. Boring but critical to scale without issues.",
    items: [
      { name: "Legal structure (individual / entity)", status: "todo" },
      { name: "Base client contracts", status: "todo" },
      { name: "NDA and confidentiality agreements", status: "partial" },
      { name: "SaaS intellectual property", status: "todo" },
      { name: "Basic invoicing and finances", status: "todo" },
      { name: "Payment logistics (domestic and international)", status: "todo" },
    ],
  },
  {
    id: "producto",
    label: "05 — PRODUCT / SAAS",
    subtitle: "What you build",
    color: "#9E6EC8",
    status: "wip",
    statusLabel: "In development",
    description: "Industrial SaaS as an independent product. Needs its own lifecycle.",
    items: [
      { name: "Concept and stack defined", status: "done" },
      { name: "v1.0 product roadmap", status: "partial" },
      { name: "Internal technical documentation", status: "partial" },
      { name: "SaaS pricing model", status: "todo" },
      { name: "Go-to-market strategy", status: "todo" },
      { name: "Support and SLA defined", status: "todo" },
    ],
  },
  {
    id: "jarvis",
    label: "06 — JARVIS",
    subtitle: "The automated company",
    color: "#C8C86E",
    status: "future",
    statusLabel: "Future",
    description: "The server that automates everything mundane. Can only be built on solid foundations.",
    items: [
      { name: "Jarvis server architecture", status: "todo" },
      { name: "Module: repos and files", status: "todo" },
      { name: "Module: quoting", status: "todo" },
      { name: "Module: logistics and finance", status: "todo" },
      { name: "Module: legal aspects", status: "todo" },
      { name: "Integration with company context (markdowns)", status: "todo" },
    ],
  },
];

const phases = [
  {
    num: "I",
    name: "ADMINISTRATIVE FOUNDATIONS",
    timeframe: "Now → next few weeks",
    color: "#C86E6E",
    pillars: ["identidad", "comercial", "legal-admin"],
    description: "Close the company-side gaps. Without this, growth creates debt.",
  },
  {
    num: "II",
    name: "COMPLETE OPERATIONS",
    timeframe: "Parallel / next",
    color: "#6E9EC8",
    pillars: ["operaciones", "producto"],
    description: "Finish templates, refine the SaaS. The production machinery.",
  },
  {
    num: "III",
    name: "JARVIS MVP",
    timeframe: "Once I and II are solid",
    color: "#C8C86E",
    pillars: ["jarvis"],
    description: "Automate what already works manually. Never before that.",
  },
];

const statusConfig = {
  done: { label: "Done", color: "#6EC88E", dot: "●" },
  partial: { label: "Partial", color: "#C8A96E", dot: "◐" },
  wip: { label: "In progress", color: "#6E9EC8", dot: "◌" },
  todo: { label: "Pending", color: "#555", dot: "○" },
};

export default function App() {
  const [selected, setSelected] = useState(pillars[0]);
  const [activeTab, setActiveTab] = useState("pillars");

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0D0D0D",
      color: "#E8E0D0",
      fontFamily: "'Courier New', monospace",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #222",
        padding: "24px 32px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
      }}>
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#555", marginBottom: "6px" }}>
            COMPANY — STRUCTURAL MAP
          </div>
          <div style={{ fontSize: "22px", letterSpacing: "1px", color: "#E8E0D0" }}>
            INDUSTRIAL ENGINEERING & SAAS
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {["pillars", "phases"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? "#1A1A1A" : "transparent",
                border: `1px solid ${activeTab === tab ? "#333" : "#222"}`,
                color: activeTab === tab ? "#E8E0D0" : "#555",
                padding: "6px 16px",
                fontSize: "10px",
                letterSpacing: "2px",
                cursor: "pointer",
                textTransform: "uppercase",
              }}
            >
              {tab === "pillars" ? "PILLARS" : "PHASES"}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "pillars" && (
        <div style={{ display: "flex", height: "calc(100vh - 89px)" }}>
          {/* Left: pillar list */}
          <div style={{
            width: "280px",
            borderRight: "1px solid #1A1A1A",
            overflowY: "auto",
            flexShrink: 0,
          }}>
            {pillars.map(p => (
              <div
                key={p.id}
                onClick={() => setSelected(p)}
                style={{
                  padding: "18px 24px",
                  borderBottom: "1px solid #161616",
                  cursor: "pointer",
                  background: selected.id === p.id ? "#131313" : "transparent",
                  borderLeft: selected.id === p.id ? `2px solid ${p.color}` : "2px solid transparent",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#444", marginBottom: "4px" }}>
                  {p.label}
                </div>
                <div style={{ fontSize: "13px", color: selected.id === p.id ? p.color : "#999", marginBottom: "6px" }}>
                  {p.subtitle}
                </div>
                <StatusBadge status={p.status} label={p.statusLabel} color={p.color} />
              </div>
            ))}
          </div>

          {/* Right: detail */}
          <div style={{ flex: 1, padding: "32px 40px", overflowY: "auto" }}>
            <div style={{ maxWidth: "640px" }}>
              <div style={{ fontSize: "9px", letterSpacing: "4px", color: "#444", marginBottom: "8px" }}>
                {selected.label}
              </div>
              <div style={{
                fontSize: "28px",
                color: selected.color,
                marginBottom: "12px",
                letterSpacing: "0.5px",
              }}>
                {selected.subtitle}
              </div>
              <div style={{
                fontSize: "13px",
                color: "#888",
                lineHeight: "1.7",
                marginBottom: "32px",
                borderLeft: `1px solid ${selected.color}40`,
                paddingLeft: "16px",
              }}>
                {selected.description}
              </div>

              <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#444", marginBottom: "16px" }}>
                ITEMS
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                {selected.items.map((item, i) => {
                  const s = statusConfig[item.status];
                  return (
                    <div key={i} style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      padding: "12px 16px",
                      background: "#0F0F0F",
                      borderLeft: `1px solid ${item.status === "done" ? selected.color + "60" : "#1A1A1A"}`,
                    }}>
                      <span style={{ color: s.color, fontSize: "14px", width: "16px" }}>{s.dot}</span>
                      <span style={{
                        fontSize: "12px",
                        color: item.status === "done" ? "#CCC" : item.status === "todo" ? "#444" : "#888",
                        flex: 1,
                      }}>{item.name}</span>
                      <span style={{
                        fontSize: "9px",
                        letterSpacing: "2px",
                        color: s.color,
                        opacity: 0.7,
                      }}>{s.label.toUpperCase()}</span>
                    </div>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div style={{ marginTop: "28px" }}>
                <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#444", marginBottom: "10px" }}>
                  COMPLETENESS
                </div>
                <ProgressBar items={selected.items} color={selected.color} />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "phases" && (
        <div style={{ padding: "32px 40px", overflowY: "auto", height: "calc(100vh - 89px)" }}>
          <div style={{ maxWidth: "720px" }}>
            <div style={{ fontSize: "9px", letterSpacing: "4px", color: "#444", marginBottom: "24px" }}>
              THE PATH FORWARD — RECOMMENDED SEQUENCE
            </div>

            {phases.map((phase, i) => (
              <div key={i} style={{ marginBottom: "40px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                  <div style={{
                    width: "40px", height: "40px",
                    border: `1px solid ${phase.color}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "16px", color: phase.color, flexShrink: 0,
                  }}>{phase.num}</div>
                  <div>
                    <div style={{ fontSize: "13px", letterSpacing: "2px", color: phase.color }}>
                      {phase.name}
                    </div>
                    <div style={{ fontSize: "10px", color: "#555", marginTop: "2px" }}>
                      {phase.timeframe}
                    </div>
                  </div>
                </div>

                <div style={{
                  fontSize: "12px", color: "#777", lineHeight: "1.7",
                  marginBottom: "16px", paddingLeft: "56px",
                }}>
                  {phase.description}
                </div>

                <div style={{ paddingLeft: "56px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {phase.pillars.map(pid => {
                    const p = pillars.find(x => x.id === pid);
                    return (
                      <div
                        key={pid}
                        onClick={() => { setSelected(p); setActiveTab("pillars"); }}
                        style={{
                          padding: "6px 14px",
                          border: `1px solid ${p.color}40`,
                          fontSize: "10px",
                          letterSpacing: "1px",
                          color: p.color,
                          cursor: "pointer",
                          background: `${p.color}08`,
                        }}
                      >
                        {p.subtitle.toUpperCase()}
                      </div>
                    );
                  })}
                </div>

                {i < phases.length - 1 && (
                  <div style={{
                    marginTop: "32px",
                    paddingLeft: "56px",
                    fontSize: "20px",
                    color: "#222",
                  }}>↓</div>
                )}
              </div>
            ))}

            {/* The key insight */}
            <div style={{
              marginTop: "24px",
              padding: "20px 24px",
              border: "1px solid #1E1E1E",
              background: "#0A0A0A",
            }}>
              <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#555", marginBottom: "10px" }}>
                GUIDING PRINCIPLE
              </div>
              <div style={{ fontSize: "12px", color: "#777", lineHeight: "1.8" }}>
                Jarvis can only automate what already exists as a documented process.
                Every template, every quoting workflow, every legal clause you define today
                is a module Jarvis will run tomorrow. <span style={{ color: "#C8A96E" }}>
                Build the company once, properly. Then automate it.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status, label, color }) {
  const colors = {
    solid: "#6EC88E", partial: "#C8A96E", weak: "#C86E6E",
    wip: "#6E9EC8", future: "#666",
  };
  return (
    <span style={{
      fontSize: "8px",
      letterSpacing: "2px",
      color: colors[status] || color,
      border: `1px solid ${colors[status] || color}40`,
      padding: "2px 8px",
    }}>
      {label.toUpperCase()}
    </span>
  );
}

function ProgressBar({ items, color }) {
  const weights = { done: 1, partial: 0.5, wip: 0.3, todo: 0 };
  const total = items.length;
  const score = items.reduce((acc, item) => acc + (weights[item.status] || 0), 0);
  const pct = Math.round((score / total) * 100);

  return (
    <div>
      <div style={{
        height: "3px", background: "#1A1A1A", width: "100%", marginBottom: "8px",
      }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: color, transition: "width 0.4s ease",
        }} />
      </div>
      <div style={{ fontSize: "10px", color: "#555" }}>{pct}% complete</div>
    </div>
  );
}
