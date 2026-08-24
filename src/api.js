import { API_URL } from "./config.js";

async function call(action, payload = {}) {
  if (!API_URL || API_URL.includes("PASTE_YOUR")) {
    throw new Error(
      "No backend connected yet. Open src/config.js and paste in your Apps Script Web App URL."
    );
  }
  const res = await fetch(API_URL, {
    method: "POST",
    // text/plain avoids a CORS preflight against Apps Script, which doesn't handle OPTIONS.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, ...payload }),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  if (data && data.error) throw new Error(data.error);
  return data;
}

export const api = {
  checkOrg: (orgCode) => call("checkOrg", { orgCode }),
  adminCreateOrg: (orgCode, orgName, leadershipCode, adminPassword) =>
    call("adminCreateOrg", { orgCode, orgName, leadershipCode, adminPassword }),
  submitAssessment: (record) => call("submitAssessment", record),
  getBenchmark: () => call("getBenchmark"),
  getOrgDashboard: (orgCode, leadershipCode) =>
    call("getOrgDashboard", { orgCode, leadershipCode }),
};
