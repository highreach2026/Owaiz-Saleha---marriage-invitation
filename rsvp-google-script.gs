/**
 * Receives RSVP replies from the invitation and writes them into this Google Sheet.
 * Setup steps are in RSVP-SETUP.md.
 */
const SHEET_NAME = "RSVP";
const HEADERS = ["Updated", "Name", "Attending", "Guests", "Contact", "Notes", "Duas & Wishes", "Reply ID"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const data = JSON.parse(e.postData.contents);
    if (!data.name) return reply({ ok: false, error: "name missing" });

    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }

    const row = [
      new Date(),
      clean(data.name),
      clean(data.attending),
      clean(data.guests),
      clean(data.contact),
      clean(data.notes),
      clean(data.wishes),
      clean(data.replyId)
    ];

    // A guest who updates their reply overwrites their earlier row
    let target = sheet.getLastRow() + 1;
    if (data.replyId && sheet.getLastRow() > 1) {
      const ids = sheet.getRange(2, HEADERS.length, sheet.getLastRow() - 1, 1).getValues();
      const found = ids.findIndex((r) => r[0] === data.replyId);
      if (found >= 0) target = found + 2;
    }
    sheet.getRange(target, 1, 1, row.length).setValues([row]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Stops guest text from being run as a spreadsheet formula
function clean(value) {
  const text = String(value == null ? "" : value).slice(0, 500);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
