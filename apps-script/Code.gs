/**
 * Lighthouse Risk & Readiness — Google Sheets backend.
 *
 * Setup: create a Google Sheet, open Extensions > Apps Script, paste this
 * file in as Code.gs, then deploy as a Web App (see SETUP.md for the
 * full walkthrough). This script is BOUND to the sheet it's created from
 * — it does not need a spreadsheet ID.
 */

var ORGS_SHEET = "Orgs";
var ASSESSMENTS_SHEET = "Assessments";

// CHANGE THIS to your own password before deploying, then redeploy
// (Deploy > Manage deployments > New version) for the change to take effect.
var ADMIN_PASSWORD = "changeme123";

var ORGS_HEADERS = ["orgCode", "orgName", "leadershipCode", "createdDate"];
var ASSESSMENTS_HEADERS = [
  "id",
  "orgCode",
  "orgName",
  "staffName",
  "staffRole",
  "date",
  "overallScore",
  "categoryScoresJSON",
  "riskAnswersJSON",
];

function doGet(e) {
  return handle(e);
}

function doPost(e) {
  return handle(e);
}

function handle(e) {
  var params = {};
  try {
    if (e.postData && e.postData.contents) {
      params = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      params = e.parameter;
    }
  } catch (err) {
    params = e.parameter || {};
  }

  var action = params.action;
  var result;
  try {
    if (action === "checkOrg") result = checkOrg(params.orgCode);
    else if (action === "adminCreateOrg") result = adminCreateOrg(params);
    else if (action === "submitAssessment") result = submitAssessment(params);
    else if (action === "getBenchmark") result = getBenchmark();
    else if (action === "getOrgDashboard") result = getOrgDashboard(params.orgCode, params.leadershipCode);
    else result = { error: "Unknown action: " + action };
  } catch (err) {
    result = { error: err.message };
  }

  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/* ------------------------------------------------------------------ */
/*  SHEET HELPERS                                                       */
/* ------------------------------------------------------------------ */
function getSheet(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sheetRowsAsObjects(sheet) {
  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  var headers = values[0];
  var rows = [];
  for (var i = 1; i < values.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = values[i][j];
    }
    rows.push(obj);
  }
  return rows;
}

function randomCode(length) {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no O/0/I/1 to avoid confusion
  var out = "";
  for (var i = 0; i < length; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

/* ------------------------------------------------------------------ */
/*  ORGS                                                                */
/* ------------------------------------------------------------------ */
function checkOrg(orgCode) {
  if (!orgCode) return { error: "Missing orgCode" };
  var sheet = getSheet(ORGS_SHEET, ORGS_HEADERS);
  var rows = sheetRowsAsObjects(sheet);
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i].orgCode).toUpperCase() === String(orgCode).toUpperCase()) {
      return { exists: true, orgName: rows[i].orgName };
    }
  }
  return { exists: false };
}

function adminCreateOrg(params) {
  if (params.adminPassword !== ADMIN_PASSWORD) {
    return { error: "Incorrect admin password." };
  }
  var orgCode = params.orgCode;
  var orgName = params.orgName;
  var leadershipCode = params.leadershipCode;
  if (!orgCode || !orgName || !leadershipCode) {
    return { error: "Missing orgCode, orgName, or leadershipCode." };
  }
  var existing = checkOrg(orgCode);
  if (existing.exists) return { error: "That staff access code is already registered." };

  var sheet = getSheet(ORGS_SHEET, ORGS_HEADERS);
  sheet.appendRow([orgCode.toUpperCase(), orgName, leadershipCode.toUpperCase(), new Date().toISOString()]);
  return { success: true, orgName: orgName };
}

/* ------------------------------------------------------------------ */
/*  ASSESSMENTS                                                         */
/* ------------------------------------------------------------------ */
function submitAssessment(params) {
  if (!params.orgCode) return { error: "Missing orgCode" };
  var org = checkOrg(params.orgCode);
  if (!org.exists) return { error: "Unknown organization code." };

  var sheet = getSheet(ASSESSMENTS_SHEET, ASSESSMENTS_HEADERS);
  var id = params.id || Utilities.getUuid();
  sheet.appendRow([
    id,
    String(params.orgCode).toUpperCase(),
    org.orgName,
    params.staffName || "",
    params.staffRole || "",
    params.date || Date.now(),
    params.overallScore || 0,
    JSON.stringify(params.categoryScores || {}),
    JSON.stringify(params.riskAnswers || {}),
  ]);
  return { success: true, id: id };
}

function getBenchmark() {
  var sheet = getSheet(ASSESSMENTS_SHEET, ASSESSMENTS_HEADERS);
  var rows = sheetRowsAsObjects(sheet);
  var sums = {};
  var counts = {};
  rows.forEach(function (row) {
    var scores = {};
    try {
      scores = JSON.parse(row.categoryScoresJSON || "{}");
    } catch (e) {
      scores = {};
    }
    Object.keys(scores).forEach(function (catId) {
      var s = scores[catId];
      if (s !== null && s !== undefined) {
        sums[catId] = (sums[catId] || 0) + s;
        counts[catId] = (counts[catId] || 0) + 1;
      }
    });
  });
  var averages = {};
  Object.keys(sums).forEach(function (catId) {
    averages[catId] = Math.round(sums[catId] / counts[catId]);
  });
  return { averages: averages, assessmentCount: rows.length };
}

function getOrgDashboard(orgCode, leadershipCode) {
  if (!orgCode || !leadershipCode) return { error: "Missing orgCode or leadershipCode" };
  var orgsSheet = getSheet(ORGS_SHEET, ORGS_HEADERS);
  var orgs = sheetRowsAsObjects(orgsSheet);
  var org = null;
  for (var i = 0; i < orgs.length; i++) {
    if (String(orgs[i].orgCode).toUpperCase() === String(orgCode).toUpperCase()) {
      org = orgs[i];
      break;
    }
  }
  if (!org) return { error: "Unknown organization code." };
  if (String(org.leadershipCode).toUpperCase() !== String(leadershipCode).toUpperCase()) {
    return { error: "Invalid leadership code." };
  }

  var assessmentsSheet = getSheet(ASSESSMENTS_SHEET, ASSESSMENTS_HEADERS);
  var rows = sheetRowsAsObjects(assessmentsSheet).filter(function (row) {
    return String(row.orgCode).toUpperCase() === String(orgCode).toUpperCase();
  });

  var assessments = rows.map(function (row) {
    var categoryScores = {};
    var riskAnswers = {};
    try {
      categoryScores = JSON.parse(row.categoryScoresJSON || "{}");
    } catch (e) {}
    try {
      riskAnswers = JSON.parse(row.riskAnswersJSON || "{}");
    } catch (e) {}
    return {
      id: row.id,
      orgCode: row.orgCode,
      orgName: row.orgName,
      staffName: row.staffName,
      staffRole: row.staffRole,
      date: row.date,
      overallScore: row.overallScore,
      categoryScores: categoryScores,
      riskAnswers: riskAnswers,
    };
  });

  return { orgName: org.orgName, assessments: assessments };
}
