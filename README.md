# Google Sheets Lead Logger + Quote Calculator Starter (MIT)

Free lite starter showing how to log website form and quote-calculator inquiries straight into Google Sheets **without losing rows when staff sort columns or submit concurrently**.

- **Live interactive demo:** [Try the roofing quote calculator (`?brand=Your%20Company`)](https://sachinmaurya.online/demo/roofing/?brand=Your%20Company)
- **Full production kits & custom 48h sprints:** [sachinmaurya.online/#kits](https://sachinmaurya.online/#kits)

---

## Why This Pattern Works
Standard Apps Script snippets hardcode column numbers (`row[2]`) and skip locks. Two users submitting together overwrite each other, and moving a column corrupts every lead.

This starter (`Code.gs`) demonstrates two safe basics:
1. **`LockService.getScriptLock()`** — serializes concurrent form writes cleanly.
2. **Header-index mapping** — resolves column positions by name at runtime so column reorders don't break inserts.

## Quick Setup (3 Minutes)
1. Create a Google Sheet with row 1 headers: `ticket_id`, `created_at`, `name`, `email`, `phone`, `notes`.
2. Open **Extensions → Apps Script**, paste [`Code.gs`](./Code.gs), and save.
3. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`).
4. Send a JSON `POST` request with `{ "name": "Alex", "email": "alex@example.com", "notes": "2,400 sq ft roof" }`.

---

## Need the Full Production Kit or Done-for-You Build?

| Option | Price | What You Get |
|---|---|---|
| **[Instant Quote Calculator + Sheets Lead Tracker Kit](https://contra.com/products/HdAtW8tw-instant-quote-calculator-sheets-lead-tracker-kit)** | **$29** *(launch, reg. $39)* | Complete 3-step mobile HTML/CSS/JS calculator, dynamic `?brand=` preview URLs, urgency tagging, full Apps Script logger + email alerts, `$0/mo` deploy guide |
| **[Google Sheets Lead & Ticket Backend (Apps Script V8)](https://contra.com/products/bi8abUm3-google-sheets-lead-and-ticket-backend-apps-script-v8)** | **$29** | Full drop-in backend: auto-healing headers, sequential `LEAD-1001+` IDs, `LockService` guard, CORS-safe `POST`, email alerts |
| **[Done-for-You MK-I Sprint (Contra, 0% fee)](https://contra.com/s/BoqEFYrc-instant-quote-calculator-and-google-sheet-lead-tracker)** | **$350** *(48h)* | Custom-branded estimator wired to your pricing, Sheet, and inbox — final 50% only after testing the live preview on your phone |

Built by **Sachin Maurya** · [SachinSolutions](https://sachinmaurya.online) · `sachin@sachinmaurya.online`

## License
MIT — free for personal and commercial use.
