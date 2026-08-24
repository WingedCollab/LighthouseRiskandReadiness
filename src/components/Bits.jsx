import React from "react";
import { BRAND } from "../theme.js";
import { scoreBand } from "../content.js";

export function Logo({ size = 28, color = BRAND.cream }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* light rays */}
      <path d="M31 11 L36 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M31 15 L37 15" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M17 11 L12 8" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M17 15 L11 15" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* roof */}
      <path d="M18.5 8 L24 3 L29.5 8 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="none" />
      {/* lantern room */}
      <rect x="19.5" y="8" width="9" height="4.5" rx="0.5" stroke={color} strokeWidth="2" fill="none" />
      {/* tower */}
      <path d="M20.5 44 L21.5 12.5 L26.5 12.5 L27.5 44 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="none" />
      {/* stripe bands */}
      <path d="M21 22h6" stroke={color} strokeWidth="1.5" />
      <path d="M20.7 32h6.6" stroke={color} strokeWidth="1.5" />
      {/* base */}
      <path d="M15 44h18" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function WebMotif({ opacity = 0.2, size = 520 }) {
  const rings = [0.2, 0.4, 0.6, 0.8, 1];
  const spokes = 12;
  const cx = size / 2,
    cy = size / 2,
    r = size / 2 - 10;
  const pts = (frac) =>
    Array.from({ length: spokes }, (_, i) => {
      const angle = (Math.PI * 2 * i) / spokes - Math.PI / 2;
      return [cx + Math.cos(angle) * r * frac, cy + Math.sin(angle) * r * frac];
    });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ opacity }}>
      {rings.map((f, idx) => (
        <polygon
          key={idx}
          points={pts(f).map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke={BRAND.cream}
          strokeWidth="1"
        />
      ))}
      {pts(1).map((p, i) => (
        <line key={i} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke={BRAND.cream} strokeWidth="1" />
      ))}
    </svg>
  );
}

export function ScoreDial({ score, size = 120 }) {
  const band = scoreBand(score);
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#EAE3DC" strokeWidth="10" fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={band.color}
          strokeWidth="10"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 0.8s ease" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "Oswald, sans-serif",
            fontSize: size * 0.28,
            fontWeight: 700,
            color: BRAND.ink,
            lineHeight: 1,
          }}
        >
          {score}
        </span>
        <span style={{ fontSize: 11, color: BRAND.slate, fontWeight: 600 }}>/ 100</span>
      </div>
    </div>
  );
}

export function Progress({ step, total }) {
  return (
    <div style={{ display: "flex", gap: 4, width: "100%" }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            background: i <= step ? BRAND.orange : "#E5DDD3",
            transition: "background 0.3s",
          }}
        />
      ))}
    </div>
  );
}

export function Eyebrow({ children }) {
  return (
    <div
      style={{
        fontFamily: "Oswald, sans-serif",
        fontSize: 12.5,
        fontWeight: 600,
        letterSpacing: 1.5,
        textTransform: "uppercase",
        color: BRAND.orange,
        marginBottom: 8,
      }}
    >
      {children}
    </div>
  );
}

export function Field({ label, icon, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13,
          fontWeight: 600,
          color: BRAND.ink,
          marginBottom: 8,
        }}
      >
        {icon} {label}
      </label>
      {children}
    </div>
  );
}

export function SectionTitle({ children, style }) {
  return (
    <h2
      style={{
        fontFamily: "Oswald, sans-serif",
        fontSize: 20,
        fontWeight: 700,
        color: BRAND.ink,
        marginBottom: 6,
        textTransform: "uppercase",
        letterSpacing: 0.5,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}
