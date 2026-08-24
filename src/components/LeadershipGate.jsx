import React, { useState } from "react";
import { ChevronLeft, ChevronRight, KeyRound, ShieldCheck } from "lucide-react";
import { BRAND, btnPrimary, btnGhost, inputStyle, h2, pText } from "../theme.js";
import { Eyebrow, Field } from "./Bits.jsx";
import { api } from "../api.js";

export default function LeadershipGate({ onReady, onCancel }) {
  const [orgCode, setOrgCode] = useState("");
  const [leadershipCode, setLeadershipCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!orgCode.trim() || !leadershipCode.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.getOrgDashboard(orgCode.trim().toUpperCase(), leadershipCode.trim().toUpperCase());
      onReady({ orgCode: orgCode.trim().toUpperCase(), dashboard: res });
    } catch (e) {
      setError(e.message || "Invalid access or leadership code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: BRAND.cream, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "60px 24px" }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        <Eyebrow>Leadership Access</Eyebrow>
        <h2 style={h2}>View your organization's dashboard</h2>
        <p style={pText}>
          Enter your organization's access code along with the separate leadership code
          issued when your org was set up.
        </p>
        <Field label="Organization access code" icon={<KeyRound size={16} />}>
          <input
            autoFocus
            value={orgCode}
            onChange={(e) => setOrgCode(e.target.value)}
            placeholder="e.g. RIVERSIDE24"
            style={{ ...inputStyle, textTransform: "uppercase" }}
          />
        </Field>
        <Field label="Leadership code" icon={<ShieldCheck size={16} />}>
          <input
            value={leadershipCode}
            onChange={(e) => setLeadershipCode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="e.g. 8KQ2M1"
            style={{ ...inputStyle, textTransform: "uppercase" }}
          />
        </Field>
        {error && <p style={{ color: BRAND.red, fontSize: 13.5 }}>{error}</p>}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
          <button onClick={onCancel} style={btnGhost}>
            <ChevronLeft size={16} /> Back
          </button>
          <button onClick={submit} disabled={loading || !orgCode.trim() || !leadershipCode.trim()} style={btnPrimary}>
            {loading ? "Checking…" : "View Dashboard"} <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
