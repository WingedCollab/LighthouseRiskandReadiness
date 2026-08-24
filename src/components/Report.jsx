import React from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { BRAND } from "../theme.js";
import { CATEGORIES, scoreBand } from "../content.js";
import { ScoreDial, SectionTitle } from "./Bits.jsx";
import { cardStyle, pText } from "../theme.js";

export default function Report({
  overallScore,
  categoryScores,
  compareLabel = "Cross-Org Average",
  compareScores = {},
  primaryLabel = "Score",
}) {
  const band = scoreBand(overallScore);

  const radarData = CATEGORIES.map((cat) => ({
    category: cat.short,
    [primaryLabel]: categoryScores[cat.id] ?? 0,
    [compareLabel]: compareScores[cat.id] ?? 0,
  }));

  const vulnerabilities = CATEGORIES.filter((cat) => {
    const s = categoryScores[cat.id];
    return s !== null && s !== undefined && s < 40;
  }).sort((a, b) => categoryScores[a.id] - categoryScores[b.id]);

  const strengths = CATEGORIES.filter((cat) => {
    const s = categoryScores[cat.id];
    return s !== null && s !== undefined && s >= 70;
  });

  const applicableCount = CATEGORIES.length - Object.values(categoryScores).filter((v) => v === null || v === undefined).length;

  return (
    <div>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 40 }}>
        <div style={{ ...cardStyle, flex: "1 1 220px", display: "flex", alignItems: "center", gap: 20 }}>
          <ScoreDial score={overallScore} />
          <div>
            <div style={{ fontSize: 12, color: BRAND.slate, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
              Overall Score
            </div>
            <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 20, fontWeight: 700, color: band.color }}>
              {band.label}
            </div>
          </div>
        </div>
        <div style={{ ...cardStyle, flex: "2 1 320px" }}>
          <div style={{ fontSize: 12, color: BRAND.slate, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>
            Snapshot
          </div>
          <div style={{ display: "flex", gap: 24 }}>
            <div>
              <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 28, fontWeight: 700, color: BRAND.red }}>
                {vulnerabilities.length}
              </div>
              <div style={{ fontSize: 12.5, color: BRAND.slate }}>Priority gaps</div>
            </div>
            <div>
              <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 28, fontWeight: 700, color: BRAND.green }}>
                {strengths.length}
              </div>
              <div style={{ fontSize: 12.5, color: BRAND.slate }}>Strong areas</div>
            </div>
            <div>
              <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 28, fontWeight: 700, color: BRAND.plum }}>
                {applicableCount}/{CATEGORIES.length}
              </div>
              <div style={{ fontSize: 12.5, color: BRAND.slate }}>Categories applicable</div>
            </div>
          </div>
        </div>
      </div>

      <SectionTitle>The Web of Protection</SectionTitle>
      <p style={pText}>Score plotted against {compareLabel.toLowerCase()}.</p>
      <div style={{ ...cardStyle, height: 420, padding: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} outerRadius="70%">
            <PolarGrid stroke="#E5DDD3" />
            <PolarAngleAxis dataKey="category" tick={{ fill: BRAND.ink, fontSize: 11 }} />
            <Radar name={compareLabel} dataKey={compareLabel} stroke={BRAND.greyLight} fill={BRAND.greyLight} fillOpacity={0.35} />
            <Radar name={primaryLabel} dataKey={primaryLabel} stroke={BRAND.purple} fill={BRAND.purple} fillOpacity={0.4} />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <SectionTitle style={{ marginTop: 40 }}>Category Breakdown</SectionTitle>
      <div style={{ display: "grid", gap: 8 }}>
        {CATEGORIES.map((cat) => {
          const s = categoryScores[cat.id];
          const isNA = s === null || s === undefined;
          const cband = isNA ? null : scoreBand(s);
          return (
            <div
              key={cat.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 16px",
                background: BRAND.paper,
                borderRadius: 8,
                border: "1px solid #ECE4D8",
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink }}>{cat.name}</span>
              {isNA ? (
                <span style={{ fontSize: 12, color: BRAND.slate, fontWeight: 600 }}>N/A</span>
              ) : (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 999,
                    color: "#fff",
                    background: cband.color,
                  }}
                >
                  {s}/100
                </span>
              )}
            </div>
          );
        })}
      </div>

      {vulnerabilities.length > 0 && (
        <>
          <SectionTitle style={{ marginTop: 40 }}>Priority Vulnerabilities</SectionTitle>
          <div style={{ display: "grid", gap: 12 }}>
            {vulnerabilities.map((cat) => (
              <div key={cat.id} style={{ ...cardStyle, borderLeft: `4px solid ${BRAND.red}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <AlertTriangle size={16} color={BRAND.red} />
                  <span style={{ fontWeight: 700, color: BRAND.ink }}>{cat.name}</span>
                  <span style={{ marginLeft: "auto", fontSize: 12, color: BRAND.slate }}>
                    {categoryScores[cat.id]}/100
                  </span>
                </div>
                <p style={{ fontSize: 13.5, color: BRAND.slate, margin: "0 0 8px" }}>{cat.blurb}</p>
                <p style={{ fontSize: 13.5, color: BRAND.ink, margin: 0 }}>
                  <strong>Recommendation:</strong> {cat.recommendation}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      {strengths.length > 0 && (
        <>
          <SectionTitle style={{ marginTop: 40 }}>Strong Areas</SectionTitle>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {strengths.map((cat) => (
              <span
                key={cat.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 600,
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "#EAF4EE",
                  color: BRAND.green,
                }}
              >
                <CheckCircle2 size={14} /> {cat.name}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
