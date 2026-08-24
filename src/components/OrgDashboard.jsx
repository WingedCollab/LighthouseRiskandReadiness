import React, { useMemo } from "react";
import { Home, Printer, Users } from "lucide-react";
import { BRAND, btnGhost, cardStyle } from "../theme.js";
import { Logo, WebMotif, SectionTitle } from "./Bits.jsx";
import { CATEGORIES, scoreBand, overallScore } from "../content.js";
import Report from "./Report.jsx";

export default function OrgDashboard({ orgCode, orgName, assessments, benchmark, compareLabel = "Cross-Org Average", onHome, onViewStaff }) {
  const aggregate = useMemo(() => {
    const sums = {};
    const counts = {};
    CATEGORIES.forEach((c) => {
      sums[c.id] = 0;
      counts[c.id] = 0;
    });
    assessments.forEach((a) => {
      CATEGORIES.forEach((c) => {
        const s = a.categoryScores?.[c.id];
        if (s !== null && s !== undefined) {
          sums[c.id] += s;
          counts[c.id] += 1;
        }
      });
    });
    const scores = {};
    CATEGORIES.forEach((c) => {
      scores[c.id] = counts[c.id] > 0 ? Math.round(sums[c.id] / counts[c.id]) : null;
    });
    return scores;
  }, [assessments]);

  const orgOverall = overallScore(aggregate);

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
        <button onClick={onHome} style={btnGhost}>
          <Home size={16} /> Home
        </button>
        <button onClick={() => window.print()} style={btnGhost}>
          <Printer size={16} /> Print / Save PDF
        </button>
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
            <span style={{ fontFamily: "Oswald, sans-serif", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>
              Leadership Dashboard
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
            {orgName}
          </h1>
          <p style={{ opacity: 0.8, fontSize: 14, marginTop: 6 }}>
            {assessments.length} assessment{assessments.length === 1 ? "" : "s"} on record
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "36px 24px 90px" }}>
        {assessments.length === 0 ? (
          <div style={{ ...cardStyle, textAlign: "center", padding: 40, color: BRAND.slate }}>
            No staff have taken the assessment yet. Share your organization's access code to
            get started.
          </div>
        ) : (
          <>
            <SectionTitle>Organization Snapshot</SectionTitle>
            <p style={{ fontSize: 14.5, color: BRAND.slate, marginBottom: 24 }}>
              Averaged across all {assessments.length} staff assessment
              {assessments.length === 1 ? "" : "s"} on record for {orgName}.
            </p>
            <Report
              overallScore={orgOverall}
              categoryScores={aggregate}
              compareLabel={compareLabel}
              compareScores={benchmark}
              primaryLabel={orgName}
            />

            <SectionTitle style={{ marginTop: 48 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Users size={18} /> Individual Staff Results
              </span>
            </SectionTitle>
            <div style={{ display: "grid", gap: 10 }}>
              {assessments
                .slice()
                .sort((a, b) => b.date - a.date)
                .map((a) => {
                  const band = scoreBand(a.overallScore);
                  return (
                    <button
                      key={a.id}
                      onClick={() => onViewStaff(a)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        background: BRAND.paper,
                        border: "1px solid #ECE4D8",
                        borderRadius: 12,
                        padding: "14px 18px",
                        cursor: "pointer",
                        textAlign: "left",
                        width: "100%",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, color: BRAND.ink, fontSize: 14.5 }}>
                          {a.staffName || "Anonymous"}
                          {a.staffRole ? ` · ${a.staffRole}` : ""}
                        </div>
                        <div style={{ fontSize: 12.5, color: BRAND.slate }}>
                          {new Date(a.date).toLocaleDateString()}
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          padding: "4px 10px",
                          borderRadius: 999,
                          color: "#fff",
                          background: band.color,
                        }}
                      >
                        {a.overallScore}/100
                      </span>
                    </button>
                  );
                })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
