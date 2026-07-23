import { useState } from "react";

const pillars = [
  {
    id: "identidad",
    label: "01 — IDENTIDAD",
    subtitle: "Quién sos",
    color: "#C8A96E",
    status: "solid",
    statusLabel: "Sólido",
    description: "La razón de existir de la empresa. Todo lo demás se ancla acá.",
    items: [
      { name: "Misión / Visión / Valores", status: "done" },
      { name: "Propuesta de valor (ingeniería + SaaS)", status: "done" },
      { name: "Posicionamiento de mercado", status: "partial" },
      { name: "Nombre, marca visual, tono de comunicación", status: "partial" },
      { name: "Documento fundacional (company.md)", status: "todo" },
    ],
  },
  {
    id: "operaciones",
    label: "02 — OPERACIONES",
    subtitle: "Cómo trabajás",
    color: "#6E9EC8",
    status: "partial",
    statusLabel: "Parcial",
    description: "Los procesos que hacen funcionar la empresa día a día, sin depender de tu memoria.",
    items: [
      { name: "Flujo de onboarding de proyectos", status: "partial" },
      { name: "40 templates de proyecto", status: "wip" },
      { name: "Estándares técnicos y de código", status: "done" },
      { name: "Manejo de versiones y repos (Git)", status: "done" },
      { name: "Flujo de QA y entrega", status: "todo" },
      { name: "Gestión de tiempo y prioridades (SoloDev)", status: "todo" },
    ],
  },
  {
    id: "comercial",
    label: "03 — COMERCIAL",
    subtitle: "Cómo vendés",
    color: "#C86E6E",
    status: "weak",
    statusLabel: "Flaco",
    description: "El motor de ingresos. Sin esto sólido, la empresa técnicamente perfecta no escala.",
    items: [
      { name: "Pricing estructura y lógica", status: "partial" },
      { name: "Modelo de cotización automatizable", status: "todo" },
      { name: "Pipeline de leads y seguimiento", status: "todo" },
      { name: "Propuesta comercial template", status: "todo" },
      { name: "Condiciones de contratación base", status: "todo" },
      { name: "Estrategia de adquisición (cómo encontrás clientes)", status: "todo" },
    ],
  },
  {
    id: "legal-admin",
    label: "04 — LEGAL & ADMIN",
    subtitle: "Cómo te protegés",
    color: "#8EC86E",
    status: "weak",
    statusLabel: "Flaco",
    description: "El esqueleto legal y financiero. Aburrido pero crítico para escalar sin problemas.",
    items: [
      { name: "Estructura legal (persona física / jurídica)", status: "todo" },
      { name: "Contratos base con clientes", status: "todo" },
      { name: "NDA y acuerdos de confidencialidad", status: "todo" },
      { name: "Propiedad intelectual del SaaS", status: "todo" },
      { name: "Facturación y finanzas básicas", status: "todo" },
      { name: "Logística de cobro (local e internacional)", status: "todo" },
    ],
  },
  {
    id: "producto",
    label: "05 — PRODUCTO / SAAS",
    subtitle: "Lo que construís",
    color: "#9E6EC8",
    status: "wip",
    statusLabel: "En desarrollo",
    description: "El SaaS industrial como producto independiente. Necesita su propio ciclo de vida.",
    items: [
      { name: "Concepto y stack definidos", status: "done" },
      { name: "Roadmap de producto v1.0", status: "partial" },
      { name: "Documentación técnica interna", status: "partial" },
      { name: "Modelo de pricing SaaS", status: "todo" },
      { name: "Estrategia go-to-market", status: "todo" },
      { name: "Soporte y SLA definidos", status: "todo" },
    ],
  },
  {
    id: "jarvis",
    label: "06 — JARVIS",
    subtitle: "La empresa automatizada",
    color: "#C8C86E",
    status: "future",
    statusLabel: "Futuro",
    description: "El servidor que automatiza todo lo mundano. Solo puede construirse sobre bases sólidas.",
    items: [
      { name: "Arquitectura del servidor Jarvis", status: "todo" },
      { name: "Módulo: repos y archivos", status: "todo" },
      { name: "Módulo: cotizaciones", status: "todo" },
      { name: "Módulo: logística y finanzas", status: "todo" },
      { name: "Módulo: aspectos legales", status: "todo" },
      { name: "Integración con contexto empresarial (markdowns)", status: "todo" },
    ],
  },
];

const phases = [
  {
    num: "I",
    name: "BASES ADMINISTRATIVAS",
    timeframe: "Ahora → próximas semanas",
    color: "#C86E6E",
    pillars: ["identidad", "comercial", "legal-admin"],
    description: "Cerrar los huecos del lado empresa. Sin esto, crecer crea deuda.",
  },
  {
    num: "II",
    name: "OPERACIONES COMPLETAS",
    timeframe: "Paralelo / siguiente",
    color: "#6E9EC8",
    pillars: ["operaciones", "producto"],
    description: "Terminar templates, afinar el SaaS. La maquinaria productiva.",
  },
  {
    num: "III",
    name: "JARVIS MVP",
    timeframe: "Cuando I y II estén sólidos",
    color: "#C8C86E",
    pillars: ["jarvis"],
    description: "Automatizar lo que ya funciona manualmente. Nunca antes.",
  },
];

const statusConfig = {
  done: { label: "Listo", color: "#6EC88E", dot: "●" },
  partial: { label: "Parcial", color: "#C8A96E", dot: "◐" },
  wip: { label: "En progreso", color: "#6E9EC8", dot: "◌" },
  todo: { label: "Pendiente", color: "#555", dot: "○" },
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
            EMPRESA — MAPA ESTRUCTURAL
          </div>
          <div style={{ fontSize: "22px", letterSpacing: "1px", color: "#E8E0D0" }}>
            INGENIERÍA & SAAS INDUSTRIAL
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
              {tab === "pillars" ? "PILARES" : "FASES"}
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
                ÍTEMS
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
                  COMPLETITUD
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
              CAMINO A SEGUIR — SECUENCIA RECOMENDADA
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
                PRINCIPIO GUÍA
              </div>
              <div style={{ fontSize: "12px", color: "#777", lineHeight: "1.8" }}>
                Jarvis solo puede automatizar lo que ya existe como proceso documentado.
                Cada template, cada flujo de cotización, cada cláusula legal que definas hoy
                es un módulo que Jarvis va a ejecutar mañana. <span style={{ color: "#C8A96E" }}>
                Construís la empresa una vez, bien. Después la automatizás.</span>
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
      <div style={{ fontSize: "10px", color: "#555" }}>{pct}% completado</div>
    </div>
  );
}
