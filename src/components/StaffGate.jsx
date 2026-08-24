import React, { useState } from "react";
import { ChevronLeft, ChevronRight, KeyRound, Building2, User, MailQuestion } from "lucide-react";
import { BRAND, btnPrimary, btnGhost, inputStyle, h2, pText } from "../theme.js";
import { Eyebrow, Field } from "./Bits.jsx";
import { api } from "../api.js";

export default function StaffGate({ onReady, onCancel }) {
  const [step, setStep] = useState("code"); // code | notFound | staffInfo
  const [orgCode, setOrgCode] = useState("");
  const [orgName, setOrgName] = useState("");
  const [staffName, setStaffName] = useState("");
  const [staffRole, setStaffRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
        setStep("notFound");
      }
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

  return (
    <div style={{ minHeight: "100vh", background: BRAND.cream, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "60px 24px" }}>
      <div style={{ maxWidth: 480, width: "100%" }}>
        {step === "code" && (
          <>
            <Eyebrow>Staff Assessment</Eyebrow>
            <h2 style={h2}>Enter your organization's access code</h2>
            <p style={pText}>
              Your Lighthouse consultant gave your organization this code when you were set
              up in the system.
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

        {step === "notFound" && (
          <>
            <Eyebrow>Code not recognized</Eyebrow>
            <h2 style={h2}>We couldn't find that organization</h2>
            <p style={pText}>
              That access code isn't registered yet. Organizations are set up by your
              Lighthouse consultant — reach out to them to get your organization added, or
              double-check the code you were given.
            </p>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10, background: "#FDF3E9", border: "1px solid #F2D9BB", borderRadius: 10, padding: "12px 16px", marginBottom: 8 }}>
              <MailQuestion size={16} color={BRAND.amber} style={{ marginTop: 2, flexShrink: 0 }} />
              <p style={{ fontSize: 13, color: BRAND.ink, margin: 0, lineHeight: 1.5 }}>
                The code you entered was <strong>{orgCode.trim().toUpperCase()}</strong>. If
                that looks right, it just hasn't been set up on our end yet.
              </p>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
              <button onClick={() => setStep("code")} style={btnGhost}>
                <ChevronLeft size={16} /> Try a different code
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
