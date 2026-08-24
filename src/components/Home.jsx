import React from "react";
import { ArrowRight, ClipboardList, LineChart, FileSearch } from "lucide-react";
import { BRAND, btnGhost, btnPrimary, cardStyle } from "../theme.js";
import { Logo, WebMotif } from "./Bits.jsx";

export default function Home({ onStaff, onLeadership, onSample, onAdmin }) {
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
