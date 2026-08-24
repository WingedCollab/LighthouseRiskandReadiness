import React from "react";
import { Home, Printer, Plus } from "lucide-react";
import { BRAND, btnGhost, btnPrimary } from "../theme.js";
import { Logo, WebMotif } from "./Bits.jsx";
import Report from "./Report.jsx";

export default function ResultsPage({
  record,
  benchmark,
  compareLabel = "Cross-Org Average",
  onBack,
  backLabel = "Dashboard",
  onRestart,
  showRestart = true,
}) {
  return (
    <div style={{ background: BRAND.cream, minHeight: "100vh" }}>
      <div
        className="no-print"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 24px",
          background: BRAND.paper,
          borderBottom: "1px solid #ECE4D8",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <button onClick={onBack} style={btnGhost}>
          <Home size={16} /> {backLabel}
        </button>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => window.print()} style={btnGhost}>
            <Printer size={16} /> Print / Save PDF
          </button>
          {showRestart && (
            <button onClick={onRestart} style={btnPrimary}>
              <Plus size={16} /> New Assessment
            </button>
          )}
        </div>
      </div>

      <div
        style={{
          background: `linear-gradient(135deg, ${BRAND.plum}, ${BRAND.plumDark})`,
          color: BRAND.cream,
          padding: "48px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -140, top: -160 }}>
          <WebMotif opacity={0.24} size={580} />
        </div>
        <div style={{ maxWidth: 880, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, opacity: 0.85 }}>
            <Logo size={20} />
            <span
              style={{
                fontFamily: "Oswald, sans-serif",
                fontSize: 13,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Lighthouse Web of Protection
            </span>
          </div>
          <h1
            style={{
              fontFamily: "Oswald, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(26px, 4vw, 38px)",
              margin: 0,
              textTransform: "uppercase",
            }}
          >
            {record.orgName}
          </h1>
          <p style={{ opacity: 0.8, fontSize: 14, marginTop: 6 }}>
            {record.staffName ? `${record.staffName}${record.staffRole ? " · " + record.staffRole : ""} · ` : ""}
            Assessed {new Date(record.date).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "36px 24px 90px" }}>
        <Report
          overallScore={record.overallScore}
          categoryScores={record.categoryScores}
          compareLabel={compareLabel}
          compareScores={benchmark}
          primaryLabel={record.staffName || "Score"}
        />
      </div>
    </div>
  );
}
