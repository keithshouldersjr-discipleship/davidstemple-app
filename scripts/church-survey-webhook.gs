// Deploy as a web app executing as the church account. The public endpoint
// accepts writes only with CHURCH_SURVEY_WEBHOOK_SECRET; it has no read endpoint.
const SURVEY_PRIORITIES = ["Understanding the Bible", "Prayer and spiritual growth", "Building Christian friendships", "Serving in ministry", "Family and marriage", "Leadership development", "Navigating life's challenges"];

function setupSurvey() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("CHURCH_SURVEY_WEBHOOK_SECRET")) throw new Error("Set CHURCH_SURVEY_WEBHOOK_SECRET in Script Properties first.");
  if (props.getProperty("SURVEY_SPREADSHEET_ID")) { console.log("Already configured: https://docs.google.com/spreadsheets/d/" + props.getProperty("SURVEY_SPREADSHEET_ID")); return; }
  const book = SpreadsheetApp.create("David's Temple – 2026 Church Family Survey");
  // Save immediately so an interrupted setup never creates duplicate workbooks.
  props.setProperty("SURVEY_SPREADSHEET_ID", book.getId());
  initializeSurveySheets_(book);
  console.log(book.getUrl());
}

function initializeSurveySheets_(book) {
  book.setSpreadsheetTimeZone("America/Chicago");
  const responses = book.getSheets()[0].setName("Survey Responses");
  responses.appendRow(["Timestamp", "Relationship with God", "Bible confidence", "Church connection", "Support and care", "Growth priorities", "Year highlight / anticipation", "Written feedback", "Submission ID"]);
  responses.hideColumns(9);
  const dashboard = book.insertSheet("Pastoral Dashboard");
  dashboard.getRange("A1:B1").setValues([["Growing Together · 2027 Planning", ""]]);
  dashboard.getRange("A3:B3").setValues([["Total responses", "=COUNTA('Survey Responses'!A2:A)"]]);
  dashboard.getRange("A5:B5").setValues([["Spiritual journey", "Average rating (1–5)"]]);
  ["Relationship with God", "Bible confidence", "Church connection", "Support and care"].forEach((label, i) => {
    const col = String.fromCharCode(66 + i);
    dashboard.getRange(i + 6, 1, 1, 2).setValues([[label, `=IF(COUNT('Survey Responses'!${col}2:${col})=0,"",AVERAGE('Survey Responses'!${col}2:${col}))`]]);
  });
  dashboard.getRange("B6:B9").setNumberFormat("0.00");
  dashboard.getRange("A13:B13").setValues([["Growth priority", "Members selecting"]]);
  SURVEY_PRIORITIES.forEach((label, i) => dashboard.getRange(i + 14, 1, 1, 2).setValues([[label, `=COUNTIF('Survey Responses'!F2:F,"*"&A${i + 14}&"*")`]]));
  dashboard.getRange("A23:B24").setValues([["Use alongside prayer, conversation, and ministry planning.", ""], ["Members may select multiple priorities. Blank averages mean no responses yet.", ""]]);
  dashboard.insertChart(dashboard.newChart().asBarChart().addRange(dashboard.getRange("A5:B9")).setPosition(2, 4, 0, 0).setOption("title", "Spiritual journey · Average ratings").setOption("hAxis", { viewWindow: { min: 0, max: 5 } }).setOption("colors", ["#214d39"]).setOption("legend", { position: "none" }).build());
  dashboard.insertChart(dashboard.newChart().asBarChart().addRange(dashboard.getRange("A13:B20")).setPosition(20, 4, 0, 0).setOption("title", "Where our church family wants to grow").setOption("colors", ["#214d39"]).setOption("legend", { position: "none" }).build());
  const review = book.insertSheet("Pastoral Review");
  review.appendRow(["Timestamp", "Year highlight / anticipation", "Written feedback", "Pastoral observations", "Identified needs", "Potential actions", "Submission ID"]);
  review.hideColumns(7);
  [responses, dashboard, review].forEach(sheet => {
    sheet.setFrozenRows(1);
    sheet.getDataRange().setFontFamily("Arial").setFontSize(11).setVerticalAlignment("top").setWrap(true);
    sheet.getRange(1, 1, 1, sheet.getLastColumn()).setBackground("#214d39").setFontColor("#ffffff").setFontWeight("bold");
    sheet.setRowHeight(1, 42);
    sheet.setColumnWidth(1, 180);
  });
  responses.setColumnWidths(2, 5, 150); responses.setColumnWidths(7, 2, 400);
  review.setColumnWidths(2, 2, 420); review.setColumnWidths(4, 3, 280);
  dashboard.setColumnWidth(1, 370); dashboard.setColumnWidth(2, 180);
  [5, 13].forEach(row => dashboard.getRange(row, 1, 1, 2).setBackground("#e7ede5").setFontWeight("bold"));
  responses.getRange("A2:A").setNumberFormat("mmm d, yyyy h:mm AM/PM");
  review.getRange("A2:A").setNumberFormat("mmm d, yyyy h:mm AM/PM");
  SpreadsheetApp.flush();
}

function doPost(event) {
  const lock = LockService.getScriptLock();
  try {
    if (!event || !event.postData || event.postData.contents.length > 24000) return surveyJson_({ ok: false });
    const p = JSON.parse(event.postData.contents);
    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty("CHURCH_SURVEY_WEBHOOK_SECRET");
    if (!secret || p.secret !== secret) return surveyJson_({ ok: false });
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(p.submissionId) || !Array.isArray(p.ratings) || p.ratings.length !== 4 || !p.ratings.every(n => Number.isInteger(n) && n >= 1 && n <= 5) || !Array.isArray(p.priorities) || p.priorities.length > 7 || new Set(p.priorities).size !== p.priorities.length || !p.priorities.every(s => SURVEY_PRIORITIES.includes(s)) || typeof p.highlight !== "string" || p.highlight.length > 2001 || typeof p.feedback !== "string" || p.feedback.length > 5001) return surveyJson_({ ok: false });
    lock.waitLock(10000);
    const book = SpreadsheetApp.openById(props.getProperty("SURVEY_SPREADSHEET_ID"));
    const sheet = book.getSheetByName("Survey Responses");
    const review = book.getSheetByName("Pastoral Review");
    const existing = sheet.getRange("I:I").createTextFinder(p.submissionId).matchEntireCell(true).findNext();
    let timestamp;
    if (existing) {
      const saved = sheet.getRange(existing.getRow(), 1, 1, 9).getValues()[0];
      if (JSON.stringify(saved.slice(1, 5)) !== JSON.stringify(p.ratings) || saved[5] !== p.priorities.join("; ") || saved[6] !== surveySafeText_(p.highlight).replace(/^'/, "") || saved[7] !== surveySafeText_(p.feedback).replace(/^'/, "")) {
        // Apps Script may retain or strip the apostrophe used to escape formulas.
        if (JSON.stringify(saved.slice(1, 5)) !== JSON.stringify(p.ratings) || saved[5] !== p.priorities.join("; ") || (saved[6] !== p.highlight && saved[6] !== p.highlight.replace(/^'/, "")) || (saved[7] !== p.feedback && saved[7] !== p.feedback.replace(/^'/, ""))) return surveyJson_({ ok: false });
      }
      timestamp = saved[0];
    } else {
      const cache = CacheService.getScriptCache();
      const minute = "survey-rate-" + Math.floor(Date.now() / 60000);
      const count = Number(cache.get(minute) || 0);
      if (count >= 60) return surveyJson_({ ok: false, limited: true });
      cache.put(minute, String(count + 1), 120);
      timestamp = new Date();
      sheet.appendRow([timestamp].concat(p.ratings, [p.priorities.join("; "), surveySafeText_(p.highlight), surveySafeText_(p.feedback), p.submissionId]));
      SpreadsheetApp.flush();
    }
    // Repair a partial write on retry without moving pastoral notes between rows.
    if ((p.highlight || p.feedback) && !review.getRange("G:G").createTextFinder(p.submissionId).matchEntireCell(true).findNext()) review.appendRow([timestamp, surveySafeText_(p.highlight), surveySafeText_(p.feedback), "", "", "", p.submissionId]);
    SpreadsheetApp.flush();
    return surveyJson_({ ok: true, submissionId: p.submissionId });
  } catch (error) {
    console.error("Survey storage failed");
    return surveyJson_({ ok: false });
  } finally { if (lock.hasLock()) lock.releaseLock(); }
}
function surveySafeText_(value) { return /^[\s\uFEFF]*[=+\-@]/.test(value) ? "'" + value : value; }
function surveyJson_(value) { return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON); }
