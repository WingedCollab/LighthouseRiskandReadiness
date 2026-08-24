import React, { useState, useEffect, useCallback } from "react";
import { BRAND, FONT_IMPORT } from "./theme.js";
import { api } from "./api.js";
import { buildSampleRecord } from "./content.js";
import Home from "./components/Home.jsx";
import StaffGate from "./components/StaffGate.jsx";
import Wizard from "./components/Wizard.jsx";
import ResultsPage from "./components/ResultsPage.jsx";
import LeadershipGate from "./components/LeadershipGate.jsx";
import OrgDashboard from "./components/OrgDashboard.jsx";

export default function App() {
  const [view, setView] = useState("home");
  const [benchmark, setBenchmark] = useState({});
  const [staffContext, setStaffContext] = useState(null); // {orgCode, orgName, staffName, staffRole}
  const [activeRecord, setActiveRecord] = useState(null);
  const [dashboardCtx, setDashboardCtx] = useState(null); // {orgCode, orgName, assessments}
  const [returnTo, setReturnTo] = useState("home"); // where the results "back" button goes

  const refreshBenchmark = useCallback(async () => {
    try {
      const res = await api.getBenchmark();
      setBenchmark(res.averages || {});
    } catch {
      // Benchmark is a nice-to-have; fail silently if the backend isn't connected yet.
    }
  }, []);

  useEffect(() => {
    refreshBenchmark();
  }, [refreshBenchmark]);

  const goHome = () => {
    setStaffContext(null);
    setActiveRecord(null);
    setDashboardCtx(null);
    setView("home");
  };

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: BRAND.ink, minHeight: "100vh", background: BRAND.cream }}>
      <style>{`
        ${FONT_IMPORT}
        * { box-sizing: border-box; }
        button:focus-visible, input:focus-visible { outline: 2px solid ${BRAND.orange}; outline-offset: 2px; }
        @media print {
          .no-print { display: none !important; }
          body { background: white; }
        }
      `}</style>

      {view === "home" && (
        <Home
          onStaff={() => setView("staffGate")}
          onLeadership={() => setView("leadershipGate")}
          onSample={() => {
            setActiveRecord(buildSampleRecord());
            setReturnTo("home");
            setView("results");
          }}
        />
      )}

      {view === "staffGate" && (
        <StaffGate
          onCancel={goHome}
          onReady={(ctx) => {
            setStaffContext(ctx);
            setView("wizard");
          }}
        />
      )}

      {view === "wizard" && staffContext && (
        <Wizard
          orgCode={staffContext.orgCode}
          orgName={staffContext.orgName}
          staffName={staffContext.staffName}
          staffRole={staffContext.staffRole}
          onCancel={() => setView("staffGate")}
          onComplete={async (record) => {
            setActiveRecord(record);
            setReturnTo("home");
            await refreshBenchmark();
            setView("results");
          }}
        />
      )}

      {view === "results" && activeRecord && (
        <ResultsPage
          record={activeRecord}
          benchmark={benchmark}
          backLabel={returnTo === "orgDashboard" ? "Back to Dashboard" : "Home"}
          showRestart={returnTo !== "orgDashboard"}
          onBack={() => {
            if (returnTo === "orgDashboard" && dashboardCtx) setView("orgDashboard");
            else goHome();
          }}
          onRestart={() => {
            setActiveRecord(null);
            setView("staffGate");
          }}
        />
      )}

      {view === "leadershipGate" && (
        <LeadershipGate
          onCancel={goHome}
          onReady={({ orgCode, dashboard }) => {
            setDashboardCtx({
              orgCode,
              orgName: dashboard.orgName,
              assessments: dashboard.assessments || [],
            });
            setView("orgDashboard");
          }}
        />
      )}

      {view === "orgDashboard" && dashboardCtx && (
        <OrgDashboard
          orgCode={dashboardCtx.orgCode}
          orgName={dashboardCtx.orgName}
          assessments={dashboardCtx.assessments}
          benchmark={benchmark}
          onHome={goHome}
          onViewStaff={(record) => {
            setActiveRecord(record);
            setReturnTo("orgDashboard");
            setView("results");
          }}
        />
      )}
    </div>
  );
}
