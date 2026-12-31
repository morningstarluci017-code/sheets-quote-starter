/**
 * Free Lite Starter — Header-Mapped, Lock-Safe Google Sheets Lead Logger (Apps Script V8)
 * MIT License — SachinSolutions (https://sachinmaurya.online)
 *
 * Setup:
 * 1. Sheet tab name: "Leads" with Row 1 headers:
 *    ticket_id | created_at | name | email | phone | notes
 * 2. Extensions -> Apps Script -> paste this file -> Save.
 * 3. Deploy -> New deployment -> Web app (Execute as: Me, Access: Anyone).
 *
 * Full production version (auto-healing headers, sequential LEAD-1001+ IDs,
 * instant email alerts, CORS-safe response helpers, and 3-step calculator UI):
 * https://sachinmaurya.online/#kits
 */

const SHEET_NAME = 'Leads';
const REQUIRED_HEADERS = ['ticket_id', 'created_at', 'name', 'email', 'phone', 'notes'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse({ ok: false, error: 'Server busy. Please retry.' });
  }

  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(REQUIRED_HEADERS);
    }

    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const row = new Array(headers.length).fill('');

    const values = {
      ticket_id: 'LEAD-' + (1000 + sheet.getLastRow()),
      created_at: new Date().toISOString(),
      name: String(payload.name || '').trim(),
      email: String(payload.email || '').trim(),
      phone: String(payload.phone || '').trim(),
      notes: String(payload.notes || '').trim(),
    };

    headers.forEach((h, idx) => {
      const key = String(h).trim().toLowerCase();
      if (Object.prototype.hasOwnProperty.call(values, key)) {
        row[idx] = values[key];
      }
    });

    sheet.appendRow(row);
    return jsonResponse({ ok: true, ticketId: values.ticket_id });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
