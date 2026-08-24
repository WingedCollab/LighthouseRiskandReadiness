import React, { useState } from "react";
import { ChevronLeft, ChevronRight, KeyRound, Building2, User, Copy, ShieldCheck } from "lucide-react";
import { BRAND, btnPrimary, btnGhost, inputStyle, cardStyle, h2, pText } from "../theme.js";
import { Eyebrow, Field } from "./Bits.jsx";
import { api } from "../api.js";

export default function StaffGate({ onReady, onCancel }) {
  const [step, setStep] = useState("code"); // code | newOrgName | showLeadershipCode | staffInfo
  const [orgCode, setOrgCode] = useState("");
  const [orgName, setOrgName] = useState("");
  const [leadershipCode, setLeadershipCode] = useState("");
  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const checkCode = async () => {
    if (!orgCode.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.checkOrg(orgCode.trim().toUpperCase());
      if (res.exists) {
        setOrgName(res.orgName);
        setStep("staffInfo");
      } else {
        setStep("newOrgName");
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const createOrg = async () => {
    if (!orgName.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.createOrg(orgCode.trim().toUpperCase(), orgName.trim());
      setLeadershipCode(res.leadershipCode);
      setStep("showLeadershipCode");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const finish = () => {
    if (!staffName.trim()) return;
    onReady({
      orgCode: orgCode.trim().toUpperCase(),
      orgName: orgName.trim(),
      staffName: staffName.trim(),
      staffRole: staffRole.trim(),
    });
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(leadershipCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ minHeight: "100vh", background: BRAND.cream, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "60px 24px" }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        {step === "code" && (
          <>
            <Eyebrow>Staff Assessment</Eyebrow>
            <h2 style={h2}>Enter your organization's access code</h2>
            <p style={pText}>
              Your Lighthouse consultant gave your organization a code. If this is the first
              time anyone from your org has used it, you'll set it up here.
            </p>
            <Field label="Access code" icon={<KeyRound size={16} />}>
              <input
                autoFocus
                value={orgCode}
                onChange={(e) => setOrgCode(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && checkCode()}
                placeholder="e.g. RIVERSIDE24"
                style={{ ...inputStyle, textTransform: "uppercase" }}
              />
            </Field>
            {error && <p style={{ color: BRAND.red, fontSize: 13.5 }}>{error}</p>}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
              <button onClick={onCancel} style={btnGhost}>
                <ChevronLeft size={16} /> Back
              </button>
              <button onClick={checkCode} disabled={loading || !orgCode.trim()} style={btnPrimary}>
                {loading ? "Checking…" : "Continue"} <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}

        {step === "newOrgName" && (
          <>
            <Eyebrow>New Organization</Eyebrow>
            <h2 style={h2}>That code isn't registered yet</h2>
            <p style={pText}>
              You'll be the first to use it — name your organization and we'll set it up.
            </p>
            <Field label="Organization name" icon={<Building2 size={16} />}>
              <input
                autoFocus
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && createOrg()}
                placeholder="e.g. Riverside Youth Center"
                style={inputStyle}
              />
            </Field>
            {error && <p style={{ color: BRAND.red, fontSize: 13.5 }}>{error}</p>}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
              <button onClick={() => setStep("code")} style={btnGhost}>
                <ChevronLeft size={16} /> Back
              </button>
              <button onClick={createOrg} disabled={loading || !orgName.trim()} style={btnPrimary}>
                {loading ? "Setting up…" : "Create Organization"} <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}

        {step === "showLeadershipCode" && (
          <>
            <Eyebrow>Save this now</Eyebrow>
            <h2 style={h2}>Your leadership dashboard code</h2>
            <p style={pText}>
              Give this code only to senior leadership. It's separate from the staff access
              code and unlocks the org-wide dashboard, showing every staff member's results
              combined. It won't be shown again.
            </p>
            <div style={{ ...cardStyle, display: "flex", alignItems: "center", justifyContent: "space-between", background: BRAND.plum, border: "none" }}>
              <span style={{ fontFamily: "Oswald, sans-serif", fontSize: 26, letterSpacing: 3, color: "#fff", fontWeight: 700 }}>
                {leadershipCode}
              </span>
              <button
                onClick={copyCode}
                style={{ ...btnGhost, borderColor: "rgba(255,255,255,0.4)", color: "#fff", background: "transparent" }}
              >
                <Copy size={15} /> {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 24 }}>
              <button onClick={() => setStep("staffInfo")} style={btnPrimary}>
                <ShieldCheck size={16} /> Saved it — Continue
              </button>
            </div>
          </>
        )}

        {step === "staffInfo" && (
          <>
            <Eyebrow>{orgName}</Eyebrow>
            <h2 style={h2}>Who's taking this assessment?</h2>
            <p style={pText}>Your individual answers roll up into your org's overall picture.</p>
            <Field label="Your name" icon={<User size={16} />}>
              <input
                autoFocus
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                placeholder="e.g. Jordan Lee"
                style={inputStyle}
              />
            </Field>
            <Field label="Your role (optional)" icon={<Building2 size={16} />}>
              <input
                value={staffRole}
                onChange={(e) => setStaffRole(e.target.value)}
                placeholder="e.g. Program Director"
                style={inputStyle}
              />
            </Field>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
              <button onClick={() => setStep("code")} style={btnGhost}>
                <ChevronLeft size={16} /> Back
              </button>
              <button onClick={finish} disabled={!staffName.trim()} style={btnPrimary}>
                Begin Assessment <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
