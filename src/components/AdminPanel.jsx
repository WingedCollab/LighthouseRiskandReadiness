import React, { useState } from "react";
import { ChevronLeft, Lock, KeyRound, Building2, ShieldCheck, RefreshCw, CheckCircle2, Plus } from "lucide-react";
import { BRAND, btnPrimary, btnGhost, inputStyle, cardStyle, h2, pText } from "../theme.js";
import { Eyebrow, Field } from "./Bits.jsx";
import { api } from "../api.js";

function randomCode(length = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no O/0/I/1
  let out = "";
  for (let i = 0; i < length; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
  return out;
}

export default function AdminPanel({ onCancel }) {
  const [adminPassword, setAdminPassword] = useState("");
  const [orgCode, setOrgCode] = useState("");
  const [orgName, setOrgName] = useState("");
  const [leadershipCode, setLeadershipCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState([]); // orgs registered this session

  const submit = async () => {
    if (!adminPassword.trim() || !orgCode.trim() || !orgName.trim() || !leadershipCode.trim()) return;
    setLoading(true);
    setError("");
    try {
      await api.adminCreateOrg(orgCode.trim().toUpperCase(), orgName.trim(), leadershipCode.trim().toUpperCase(), adminPassword);
      setRegistered((prev) => [
        { orgCode: orgCode.trim().toUpperCase(), orgName: orgName.trim(), leadershipCode: leadershipCode.trim().toUpperCase() },
        ...prev,
      ]);
      setOrgCode("");
      setOrgName("");
      setLeadershipCode("");
    } catch (e) {
      setError(e.message || "Couldn't register that organization.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: BRAND.cream, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "60px 24px" }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        <Eyebrow>Lighthouse Admin</Eyebrow>
        <h2 style={h2}>Register an organization</h2>
        <p style={pText}>
          Set both codes yourself and hand them out however you like — the staff code to
          everyone at the org, the leadership code only to whoever should see the combined
          dashboard.
        </p>

        <Field label="Admin password" icon={<Lock size={16} />}>
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            placeholder="Your admin password"
            style={inputStyle}
          />
        </Field>

        <Field label="Organization name" icon={<Building2 size={16} />}>
          <input
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            placeholder="e.g. Riverside Youth Center"
            style={inputStyle}
          />
        </Field>

        <Field label="Staff access code" icon={<KeyRound size={16} />}>
          <input
            value={orgCode}
            onChange={(e) => setOrgCode(e.target.value)}
            placeholder="e.g. RIVERSIDE24"
            style={{ ...inputStyle, textTransform: "uppercase" }}
          />
        </Field>

        <Field label="Leadership code" icon={<ShieldCheck size={16} />}>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              value={leadershipCode}
              onChange={(e) => setLeadershipCode(e.target.value)}
              placeholder="e.g. RIV-LEAD"
              style={{ ...inputStyle, textTransform: "uppercase" }}
            />
            <button
              type="button"
              onClick={() => setLeadershipCode(randomCode())}
              style={{ ...btnGhost, whiteSpace: "nowrap" }}
              title="Suggest a random code"
            >
              <RefreshCw size={14} /> Suggest
            </button>
          </div>
        </Field>

        {error && <p style={{ color: BRAND.red, fontSize: 13.5 }}>{error}</p>}

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
          <button onClick={onCancel} style={btnGhost}>
            <ChevronLeft size={16} /> Back
          </button>
          <button
            onClick={submit}
            disabled={loading || !adminPassword.trim() || !orgCode.trim() || !orgName.trim() || !leadershipCode.trim()}
            style={btnPrimary}
          >
            {loading ? "Registering…" : "Register Organization"} <Plus size={16} />
          </button>
        </div>

        {registered.length > 0 && (
          <div style={{ marginTop: 40 }}>
            <div style={{ fontSize: 12, color: BRAND.slate, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>
              Registered this session
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              {registered.map((org, i) => (
                <div key={i} style={{ ...cardStyle, display: "flex", alignItems: "center", gap: 10 }}>
                  <CheckCircle2 size={18} color={BRAND.green} style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: BRAND.ink }}>{org.orgName}</div>
                    <div style={{ fontSize: 12.5, color: BRAND.slate }}>
                      Staff code: <strong>{org.orgCode}</strong> · Leadership code: <strong>{org.leadershipCode}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
