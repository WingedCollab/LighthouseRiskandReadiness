import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND, btnPrimary, btnGhost, cardStyle, h2, pText } from "../theme.js";
import { Eyebrow, Progress, Logo } from "./Bits.jsx";
import { RISK_QUESTIONS, CATEGORIES, OPT, computeCategoryScores, overallScore, uid } from "../content.js";
import { pillBtn } from "../theme.js";
import { api } from "../api.js";

export default function Wizard({ orgCode, orgName, staffName, staffRole, onComplete, onCancel }) {
  const [riskAnswers, setRiskAnswers] = useState({});
  const [catAnswers, setCatAnswers] = useState({});
  const [stepIdx, setStepIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const activeCategories = useMemo(
    () => CATEGORIES.filter((c) => !c.gateId || riskAnswers[c.gateId] !== false),
    [riskAnswers]
  );

  const steps = useMemo(() => ["risk", ...activeCategories.map((c) => c.id)], [activeCategories]);
  const step = steps[stepIdx];
  const totalSteps = steps.length;

  const canAdvance = () => {
    if (step === "risk") return RISK_QUESTIONS.every((q) => riskAnswers[q.id] !== undefined);
    const cat = CATEGORIES.find((c) => c.id === step);
    const answers = catAnswers[cat.id] || [];
    return answers.length === cat.questions.length && answers.every((a) => a !== undefined && a !== null);
  };

  const next = async () => {
    if (stepIdx < totalSteps - 1) {
      setStepIdx(stepIdx + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const finalScores = computeCategoryScores(catAnswers, riskAnswers);
    const overall = overallScore(finalScores);
    const record = {
      id: uid(),
      orgCode,
      orgName,
      staffName,
      staffRole,
      date: Date.now(),
      riskAnswers,
      categoryScores: finalScores,
      overallScore: overall,
    };
    setSubmitting(true);
    setError("");
    try {
      await api.submitAssessment(record);
      onComplete(record);
    } catch (e) {
      setError(e.message || "Could not save this assessment. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const back = () => {
    if (stepIdx === 0) onCancel();
    else setStepIdx(stepIdx - 1);
  };

  const setCatAnswer = (catId, qIdx, score) => {
    setCatAnswers((prev) => {
      const arr = [...(prev[catId] || [])];
      arr[qIdx] = score;
      return { ...prev, [catId]: arr };
    });
  };

  return (
    <div style={{ minHeight: "100vh", background: BRAND.cream }}>
      <div
        style={{
          background: BRAND.paper,
          borderBottom: "1px solid #ECE4D8",
          padding: "16px 24px",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: BRAND.plum, fontWeight: 700, fontSize: 13 }}>
              <Logo size={18} color={BRAND.plum} /> {orgName}
            </div>
            <span style={{ fontSize: 12.5, color: BRAND.slate }}>
              Step {stepIdx + 1} of {totalSteps}
            </span>
          </div>
          <Progress step={stepIdx} total={totalSteps} />
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px 140px" }}>
        {step === "risk" && (
          <div>
            <Eyebrow>Risk Exposure</Eyebrow>
            <h2 style={h2}>Where is your organization exposed?</h2>
            <p style={pText}>
              These answers don't count against your score — they tell us which categories
              apply to your organization.
            </p>
            <div style={{ display: "grid", gap: 14 }}>
              {RISK_QUESTIONS.map((q) => (
                <div key={q.id} style={cardStyle}>
                  <div style={{ fontWeight: 600, color: BRAND.ink, marginBottom: q.help ? 4 : 12 }}>{q.text}</div>
                  {q.help && <div style={{ fontSize: 13, color: BRAND.slate, marginBottom: 12 }}>{q.help}</div>}
                  <div style={{ display: "flex", gap: 8 }}>
                    {[{ label: "Yes", val: true }, { label: "No", val: false }].map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => setRiskAnswers((p) => ({ ...p, [q.id]: opt.val }))}
                        style={pillBtn(riskAnswers[q.id] === opt.val)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {CATEGORIES.some((c) => c.id === step) &&
          (() => {
            const cat = CATEGORIES.find((c) => c.id === step);
            return (
              <div>
                <Eyebrow>
                  {`Category ${activeCategories.findIndex((c) => c.id === cat.id) + 1} of ${activeCategories.length}`}
                </Eyebrow>
                <h2 style={h2}>{cat.name}</h2>
                <p style={pText}>{cat.blurb}</p>
                <div style={{ display: "grid", gap: 14 }}>
                  {cat.questions.map((qText, qIdx) => (
                    <div key={qIdx} style={cardStyle}>
                      <div style={{ fontWeight: 600, color: BRAND.ink, marginBottom: 12 }}>{qText}</div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {OPT.map((opt) => (
                          <button
                            key={opt.label}
                            onClick={() => setCatAnswer(cat.id, qIdx, opt.score)}
                            style={pillBtn((catAnswers[cat.id] || [])[qIdx] === opt.score)}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

        {error && <p style={{ color: BRAND.red, fontSize: 13.5, marginTop: 16 }}>{error}</p>}
      </div>

      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: BRAND.paper,
          borderTop: "1px solid #ECE4D8",
          padding: "16px 24px",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
          <button onClick={back} style={btnGhost}>
            <ChevronLeft size={16} /> Back
          </button>
          <button
            onClick={next}
            disabled={!canAdvance() || submitting}
            style={{ ...btnPrimary, opacity: canAdvance() && !submitting ? 1 : 0.4, cursor: canAdvance() && !submitting ? "pointer" : "not-allowed" }}
          >
            {submitting ? "Saving…" : stepIdx === totalSteps - 1 ? "Submit & See Results" : "Continue"}{" "}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
