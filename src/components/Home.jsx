import React, { useState } from "react";
import { ArrowRight, ClipboardList, LineChart, FileSearch, ListChecks, ChevronDown, ChevronUp } from "lucide-react";
import { BRAND, btnGhost, btnPrimary, cardStyle } from "../theme.js";
import { STAFF_INSTRUCTIONS } from "../content.js";
import { Logo, WebMotif } from "./Bits.jsx";

export default function Home({ onStaff, onLeadership, onSample, onAdmin }) {
  const [showInstructions, setShowInstructions] = useState(false);
  return (
    <div>
      <div
        style={{
          background: `linear-gradient(135deg, ${BRAND.plum}, ${BRAND.plumDark})`,
          color: BRAND.cream,
          padding: "56px 32px 64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -110, top: -110 }}>
          <WebMotif />
        </div>
        <div style={{ maxWidth: 880, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <Logo />
            <span
              style={{
                fontFamily: "Oswald, sans-serif",
                fontSize: 15,
                letterSpacing: 2,
                textTransform: "uppercase",
                opacity: 0.85,
              }}
            >
              The Lighthouse Risk &amp; Readiness Consulting Group
            </span>
          </div>
          <h1
            style={{
              fontFamily: "Oswald, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(32px, 5vw, 52px)",
              margin: 0,
              lineHeight: 1.05,
              textTransform: "uppercase",
            }}
          >
            Child Safeguarding
            <br />
            <span style={{ color: BRAND.orange }}>Risk Aware Assessment</span>
          </h1>
          <p style={{ maxWidth: 520, fontSize: 16, lineHeight: 1.6, marginTop: 20, opacity: 0.9 }}>
            Take the Web of Protection assessment to see exactly where your organization
            stands, and where it's exposed, across the practices that keep children safe.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "44px 24px 90px" }}>
        <div style={{ ...cardStyle, marginBottom: 24, padding: 0, overflow: "hidden" }}>
          <button
            onClick={() => setShowInstructions((v) => !v)}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "18px 22px",
              textAlign: "left",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <ListChecks size={20} color={BRAND.orange} />
              <span style={{ fontWeight: 700, fontSize: 15, color: BRAND.ink }}>
                Before you start — read this first
              </span>
            </span>
            {showInstructions ? <ChevronUp size={18} color={BRAND.slate} /> : <ChevronDown size={18} color={BRAND.slate} />}
          </button>
          {showInstructions && (
            <div style={{ padding: "0 22px 22px" }}>
              <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10 }}>
                {STAFF_INSTRUCTIONS.map((line, i) => (
                  <li key={i} style={{ fontSize: 13.5, color: BRAND.ink, lineHeight: 1.6 }}>
                    {line}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          <div style={{ ...cardStyle, padding: 28 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: "#F6E8DC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <ClipboardList size={22} color={BRAND.orange} />
            </div>
            <h3 style={{ fontFamily: "Oswald, sans-serif", fontSize: 18, margin: "0 0 8px", color: BRAND.ink }}>
              Take an Assessment
            </h3>
            <p style={{ fontSize: 13.5, color: BRAND.slate, marginBottom: 20, lineHeight: 1.5 }}>
              For staff and volunteers. Enter your organization's access code to begin.
            </p>
            <button onClick={onStaff} style={{ ...btnPrimary, marginTop: 0 }}>
              Start Assessment <ArrowRight size={16} />
            </button>
          </div>

          <div style={{ ...cardStyle, padding: 28 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: "#EAE6EF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <LineChart size={22} color={BRAND.plum} />
            </div>
            <h3 style={{ fontFamily: "Oswald, sans-serif", fontSize: 18, margin: "0 0 8px", color: BRAND.ink }}>
              Leadership Dashboard
            </h3>
            <p style={{ fontSize: 13.5, color: BRAND.slate, marginBottom: 20, lineHeight: 1.5 }}>
              For senior leadership. View your organization's combined results across every
              staff member assessed.
            </p>
            <button
              onClick={onLeadership}
              style={{ ...btnPrimary, marginTop: 0, background: BRAND.plum }}
            >
              View Dashboard <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button onClick={onSample} style={btnGhost}>
            <FileSearch size={16} /> See an example report first
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: 56 }}>
          <button
            onClick={onAdmin}
            style={{
              background: "none",
              border: "none",
              color: BRAND.slate,
              fontSize: 12,
              cursor: "pointer",
              opacity: 0.6,
              fontFamily: "Inter, sans-serif",
            }}
          >
            Lighthouse admin
          </button>
        </div>
      </div>
    </div>
  );
}
