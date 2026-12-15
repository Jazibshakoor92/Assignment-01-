// Builds deck/Saher_IFRS18_Audit_Committee.pptx
// Run: NODE_PATH=<dir with pptxgenjs> node deck/build_deck.js
const pptxgen = require("pptxgenjs");
const path = require("path");
const OUT = path.join(__dirname, "Saher_IFRS18_Audit_Committee.pptx");

const P = { dark: "16302B", green: "2D6A4F", mint: "D8F3DC", pale: "F1F8F3", amber: "E09F3E", red: "B23A48", grey: "5B6770", ink: "1F2A2E", white: "FFFFFF" };
const H = "Cambria", B = "Calibri";

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.author = "Financial Reporting, Saher Distributors Limited";
pres.title = "IFRS 18 – Audit Committee briefing";

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: P.white },
  objects: [
    { text: { text: "Saher Distributors Limited  |  Audit Committee  |  IFRS 18", options: { x: 0.6, y: 7.05, w: 8, h: 0.3, fontFace: B, fontSize: 10, color: P.grey } } },
  ],
  slideNumber: { x: 12.3, y: 7.05, w: 0.5, h: 0.3, fontFace: B, fontSize: 10, color: P.grey, align: "right" },
});
pres.defineSlideMaster({ title: "DARK", background: { color: P.dark }, objects: [] });

function title(s, t, sub) {
  s.addText(t, { x: 0.6, y: 0.35, w: 12.1, h: 0.9, fontFace: H, fontSize: 30, bold: true, color: P.dark, valign: "top", isTextBox: true, margin: 0 });
  if (sub) s.addText(sub, { x: 0.6, y: 1.2, w: 12.1, h: 0.45, fontFace: B, fontSize: 16, color: P.grey, isTextBox: true, margin: 0 });
}
function source(s, t) {
  s.addText("Source: " + t, { x: 0.6, y: 6.6, w: 12.1, h: 0.35, fontFace: B, fontSize: 10, italic: true, color: P.grey, isTextBox: true, margin: 0 });
}
function card(s, x, y, w, h, head, body, opts = {}) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: opts.fill || P.pale }, line: { color: opts.fill || P.pale }, rectRadius: 0.08 });
  if (opts.num) {
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y + 0.25, w: 0.55, h: 0.55, fill: { color: opts.numColor || P.green }, line: { color: opts.numColor || P.green } });
    s.addText(String(opts.num), { x: x + 0.25, y: y + 0.25, w: 0.55, h: 0.55, fontFace: H, fontSize: 18, bold: true, color: P.white, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  }
  const tx = opts.num ? x + 1.0 : x + 0.3;
  s.addText(head, { x: tx, y: y + 0.22, w: w - (tx - x) - 0.25, h: 0.6, fontFace: H, fontSize: 18, bold: true, color: P.dark, valign: "middle", isTextBox: true, margin: 0 });
  s.addText(body, { x: x + 0.3, y: y + 0.95, w: w - 0.55, h: h - 1.15, fontFace: B, fontSize: 15, color: P.ink, valign: "top", isTextBox: true, margin: 0, paraSpaceAfter: 4 });
}
function stat(s, x, y, w, label, from, to, note, colour) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 2.15, fill: { color: P.pale }, line: { color: P.pale }, rectRadius: 0.08 });
  s.addText(label, { x: x + 0.25, y: y + 0.2, w: w - 0.5, h: 0.45, fontFace: B, fontSize: 15, bold: true, color: P.grey, isTextBox: true, margin: 0 });
  s.addText([{ text: from, options: { color: P.grey, fontSize: 22 } }, { text: "  →  ", options: { color: P.grey, fontSize: 22 } }, { text: to, options: { color: colour || P.dark, fontSize: 34, bold: true } }],
    { x: x + 0.25, y: y + 0.7, w: w - 0.5, h: 0.8, fontFace: H, valign: "middle", isTextBox: true, margin: 0 });
  s.addText(note, { x: x + 0.25, y: y + 1.45, w: w - 0.5, h: 0.6, fontFace: B, fontSize: 14, color: P.ink, valign: "top", isTextBox: true, margin: 0 });
}
const tblHead = (cells) => cells.map((c) => ({ text: c, options: { bold: true, color: P.white, fill: { color: P.green }, fontFace: B, fontSize: 14 } }));
const row = (cells, bold, fill) => cells.map((c, i) => ({ text: c, options: { bold: !!bold, fontFace: B, fontSize: 14, color: P.ink, fill: { color: fill || P.white }, align: i === 0 ? "left" : "right" } }));

// 1 Cover
let s = pres.addSlide({ masterName: "DARK" });
s.addText("IFRS 18 Presentation and Disclosure in Financial Statements", { x: 0.8, y: 1.6, w: 11.7, h: 1.6, fontFace: H, fontSize: 40, bold: true, color: P.white, isTextBox: true, margin: 0 });
s.addText("What changes for Saher's reported results, and the decisions needed from the Audit Committee", { x: 0.8, y: 3.25, w: 11, h: 1.0, fontFace: B, fontSize: 22, color: P.mint, isTextBox: true, margin: 0 });
s.addText("Saher Distributors Limited  |  Audit Committee  |  Presented by the CFO and Financial Reporting  |  Paper dated 15 December 2026", { x: 0.8, y: 5.6, w: 11.7, h: 0.5, fontFace: B, fontSize: 16, color: P.white, isTextBox: true, margin: 0 });
s.addText("All amounts Rs million. FY2026 (year ended 30 June 2026) used as a dry run.", { x: 0.8, y: 6.1, w: 11.7, h: 0.4, fontFace: B, fontSize: 14, italic: true, color: P.mint, isTextBox: true, margin: 0 });
s.addNotes("Purpose: 20-minute item. IFRS 18 replaces IAS 1 and changes how Saher presents its profit or loss and cash flows from the year ending 30 June 2028, with FY2027 restated. Profit and cash do not change, but operating profit, EBITDA and the covenant ratio do. We need four decisions today. All figures are Saher's FY2026 results re-presented as a dry run.");

// 2 Agenda and decisions sought
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Today we ask the Committee for four decisions", "Agenda: 20 minutes, 17 slides");
const agenda = [["What is changing and when", "Slides 4–8"], ["Impact on Saher's results", "Slides 9–13"], ["Decisions required", "Slide 14"], ["Key risks and next steps", "Slides 15–16"]];
agenda.forEach((a, i) => {
  const y = 1.95 + i * 1.1;
  s.addShape(pres.shapes.OVAL, { x: 0.7, y, w: 0.7, h: 0.7, fill: { color: P.green }, line: { color: P.green } });
  s.addText(String(i + 1), { x: 0.7, y, w: 0.7, h: 0.7, fontFace: H, fontSize: 20, bold: true, color: P.white, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  s.addText([{ text: a[0], options: { bold: true, fontSize: 18, color: P.dark, breakLine: true } }, { text: a[1], options: { fontSize: 14, color: P.grey } }], { x: 1.6, y: y - 0.05, w: 4.6, h: 0.85, fontFace: B, valign: "middle", isTextBox: true, margin: 0 });
});
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.7, y: 1.95, w: 6.0, h: 3.9, fill: { color: P.pale }, line: { color: P.pale }, rectRadius: 0.08 });
s.addText("Decisions sought (slide 14)", { x: 7.0, y: 2.1, w: 5.5, h: 0.5, fontFace: H, fontSize: 20, bold: true, color: P.dark, isTextBox: true, margin: 0 });
s.addText([
  { text: "Approve the classification judgements, subject to auditor agreement", options: { bullet: { type: "number" }, breakLine: true } },
  { text: "Recommend the public KPI set to the Board", options: { bullet: { type: "number" }, breakLine: true } },
  { text: "Mandate Treasury to agree the covenant definition with the lender", options: { bullet: { type: "number" }, breakLine: true } },
  { text: "Approve the plan and budget, with no early adoption", options: { bullet: { type: "number" } } },
], { x: 7.0, y: 2.75, w: 5.5, h: 3.3, fontFace: B, fontSize: 16, color: P.ink, paraSpaceAfter: 10, valign: "top", isTextBox: true, margin: 0 });
s.addNotes("Walk through the agenda. Flag up front that the four decisions on slide 14 are the reason for this item. Decisions 1 to 3 need to be closed by 31 March 2027; decision 4 starts the work now.");

// 3 Key messages
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Profit and cash are unchanged, but the headline measures move", "FY2026 re-presented under IFRS 18 (Rs million)");
stat(s, 0.6, 1.9, 3.95, "Operating profit", "1,845", "1,665", "−180 (−10%): bank, T-bill and dividend income moves to investing", P.red);
stat(s, 4.69, 1.9, 3.95, "EBITDA", "2,145", "1,965", "IFRS 18 basis: operating profit before D&A (para 118(b))", P.red);
stat(s, 8.78, 1.9, 3.95, "Covenant cover (min 4.0x)", "5.23x", "4.79x", "Headroom 505 → 325 if the covenant follows reported figures", P.amber);
stat(s, 0.6, 4.25, 3.95, "Operating cash flow", "950", "1,170", "+220: interest paid moves to financing; receipts to investing", P.green);
stat(s, 4.69, 4.25, 3.95, "Profit before tax / profit", "1,510", "1,510", "Profit for the year 1,060, EPS and total cash unchanged", P.green);
stat(s, 8.78, 4.25, 3.95, "Adjusted profit after tax", "1,039", "MPM", "Becomes a management-defined performance measure, audited", P.dark);
source(s, "Saher FY2026 figures; CFO paper section 6; IFRS 18 paras 69, 117–118; IAS 7 para 34A. Operating cash flow uses illustrative working capital and tax paid.");
s.addNotes("This is the whole story on one slide. Nothing economic changes: profit before tax, profit, EPS and cash are identical. What changes is where things sit. Operating profit drops 180 because investment income leaves the operating category. EBITDA drops by the same 180, and the covenant cover drops from 5.23 to 4.79 times. Operating cash flow rises 220. Adjusted profit after tax becomes an audited MPM. The operating cash flow totals rely on two illustrative assumptions; the 220 change does not.");

// 4 Why IFRS 18
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "IFRS 18 replaces IAS 1 to make performance comparable", "Issued by the IASB on 9 April 2024; effective for annual periods beginning on or after 1 January 2027");
card(s, 0.6, 1.95, 3.95, 4.3, "Defined structure", "Five categories and three required subtotals, including operating profit. Companies sampled by the IASB defined operating profit in at least nine ways.\n\nFor Saher: operating profit 1,845 becomes 1,665.", { num: 1 });
card(s, 4.69, 1.95, 3.95, 4.3, "Audited MPMs", "Company-specific 'adjusted' measures used in public communications must be reconciled in one note in the financial statements.\n\nFor Saher: EBITDA and adjusted profit after tax.", { num: 2 });
card(s, 8.78, 1.95, 3.95, 4.3, "Better grouping", "Principles for aggregation and disaggregation; 'other' only when no better label exists; by-function presenters disclose key expenses by nature.\n\nFor Saher: 'other income' of 310 is split; new expenses-by-nature note.", { num: 3 });
source(s, "IFRS Foundation press release, 9 Apr 2024; IFRS 18 paras 41–43, 47, 69, 83, 117–125, C1–C2.");
s.addNotes("Why the change: investors told the IASB that income statements had no defined structure. In an IASB sample, more than 60 of 100 companies reported an operating profit, calculated in at least nine different ways. IFRS 18 adds defined categories and subtotals, brings management's adjusted measures into an audited note, and sets rules for grouping. It applies retrospectively, so comparatives are restated.");

// 5 Pakistan adoption
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "SECP has made IFRS 18 law in Pakistan from the same date", "S.R.O. 2444(I)/2025, dated 12 December 2025");
s.addTable([
  tblHead(["Point", "What the notification says"]),
  [{ text: "Legal basis" }, { text: "Section 510 read with section 225(1), Companies Act, 2017; partially modifies S.R.O. 633(I)/2014" }],
  [{ text: "Change" }, { text: "IAS 1 is replaced by IFRS 18; IFRS 19 added (unlisted subsidiaries without public accountability only)" }],
  [{ text: "Effective" }, { text: "Annual reporting periods beginning on or after 1 January 2027" }],
  [{ text: "Applies to Saher?" }, { text: "Yes: listed companies must apply IFRS as adopted in Pakistan" }],
  [{ text: "Process" }, { text: "ICAP recommends after due process; 'the decision to adopt rests with the SECP'" }],
].map((r, i) => i === 0 ? r : r.map((c, j) => ({ text: c.text, options: { fontFace: B, fontSize: 15, color: P.ink, bold: j === 0, fill: { color: i % 2 ? P.pale : P.white } } }))),
  { x: 0.6, y: 1.9, w: 8.0, colW: [2.2, 5.8], rowH: 0.62, border: { type: "solid", pt: 0.5, color: "C9D6CF" }, valign: "middle" });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.95, y: 1.9, w: 3.8, h: 4.2, fill: { color: "FDF1E0" }, line: { color: "FDF1E0" }, rectRadius: 0.08 });
s.addText("Still to confirm", { x: 9.2, y: 2.05, w: 3.3, h: 0.5, fontFace: H, fontSize: 18, bold: true, color: P.dark, isTextBox: true, margin: 0 });
s.addText([
  { text: "Whether SECP permits early application (IFRS 18 allows it)", options: { bullet: true, breakLine: true } },
  { text: "Whether the Fourth Schedule to the Companies Act will be aligned", options: { bullet: true, breakLine: true } },
  { text: "No IFRS 18 guidance from ICAP found yet", options: { bullet: true } },
], { x: 9.2, y: 2.65, w: 3.35, h: 3.2, fontFace: B, fontSize: 15, color: P.ink, paraSpaceAfter: 8, valign: "top", isTextBox: true, margin: 0 });
source(s, "SECP S.R.O. 2444(I)/2025; IFRS Foundation, Pakistan jurisdiction profile (2024), pp. 4, 8–9; IFRS 18 para C1.");
s.addNotes("SECP notified IFRS 18 on 12 December 2025, replacing IAS 1 for annual periods beginning on or after 1 January 2027, the same as the IASB date. We read the notification on the SECP website. Two local points are open: early adoption and the Fourth Schedule. The Company Secretary will confirm both by March 2027.");

// 6 Timeline
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "For a 30 June year-end, the comparative year has already started", "First IFRS 18 annual report: year ending 30 June 2028, with FY2027 restated");
const tl = [["1 Jul 2026", "FY2027 begins: the restated comparative year", "C2"], ["30 Jun 2027", "Last IAS 1 annual report; disclose expected impact", "IAS 8.30–31"], ["1 Jul 2027", "IFRS 18 effective for Saher", "C1; S.R.O."], ["30 Sep 2027", "First IFRS 18 quarter; reconcile restated Q1 FY2027", "C4–C5"], ["30 Jun 2028", "First IFRS 18 annual report, with a line-by-line reconciliation from IAS 1", "C3"]];
s.addShape(pres.shapes.LINE, { x: 0.9, y: 3.35, w: 11.6, h: 0, line: { color: P.green, width: 3 } });
tl.forEach((t, i) => {
  const x = 0.6 + i * 2.45;
  const now = i === 0;
  s.addShape(pres.shapes.OVAL, { x: x + 0.85, y: 3.1, w: 0.5, h: 0.5, fill: { color: now ? P.amber : P.green }, line: { color: P.white, width: 2 } });
  s.addText(t[0], { x, y: 2.25, w: 2.2, h: 0.6, fontFace: H, fontSize: 18, bold: true, color: P.dark, align: "center", isTextBox: true, margin: 0 });
  s.addText(t[1], { x: x + 0.05, y: 3.85, w: 2.1, h: 1.4, fontFace: B, fontSize: 15, color: P.ink, align: "center", valign: "top", isTextBox: true, margin: 0 });
  s.addText(t[2], { x, y: 5.3, w: 2.2, h: 0.35, fontFace: B, fontSize: 12, italic: true, color: P.grey, align: "center", isTextBox: true, margin: 0 });
});
s.addText("Q1 and Q2 FY2027 are already closed under IAS 1 and must be re-tagged by February 2027.", { x: 0.6, y: 5.8, w: 12.1, h: 0.5, fontFace: B, fontSize: 16, bold: true, color: P.red, isTextBox: true, margin: 0 });
source(s, "IFRS 18 paras C1–C5; IAS 8 paras 30–31; SECP S.R.O. 2444(I)/2025.");
s.addNotes("Because our year starts on 1 July, the first year beginning on or after 1 January 2027 is the one starting 1 July 2027. Comparatives are restated, so FY2027, which started on 1 July 2026, has to be presented on the new basis. Two FY2027 quarters are already closed. The first IFRS 18 quarter is September 2027, and it must reconcile the restated Q1 FY2027 line by line.");

// 7 New structure
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Every income and expense now sits in one of five categories", "Three subtotals are required; Saher keeps its by-function expense lines");
const cats = [["Operating", "Residual: revenue, cost of sales, distribution, admin, WPPF/WWF, scrap, disposal gain, supplier FX", P.green, "Operating profit"], ["Investing", "Bank and T-bill profit, dividends, share of associate", "40916C", "Profit before financing and income taxes"], ["Financing", "Interest on borrowings and on lease liabilities", "52796F", "Profit before tax"], ["Income taxes", "IAS 12 tax", "6B8F71", "Profit for the year"]];
cats.forEach((c, i) => {
  const y = 1.85 + i * 1.0;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w: 2.4, h: 0.85, fill: { color: c[2] }, line: { color: c[2] }, rectRadius: 0.08 });
  s.addText(c[0], { x: 0.6, y, w: 2.4, h: 0.85, fontFace: H, fontSize: 18, bold: true, color: P.white, align: "center", valign: "middle", isTextBox: true, margin: 0 });
  s.addText(c[1], { x: 3.2, y, w: 5.3, h: 0.85, fontFace: B, fontSize: 15, color: P.ink, valign: "middle", isTextBox: true, margin: 0 });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: 8.6, y: y + 0.25, w: 0.5, h: 0.36, fill: { color: "C9D6CF" }, line: { color: "C9D6CF" } });
  s.addText(c[3], { x: 9.25, y, w: 3.5, h: 0.85, fontFace: B, fontSize: 15, bold: true, color: P.dark, valign: "middle", isTextBox: true, margin: 0 });
});
s.addText("Discontinued operations is the fifth category; Saher has none. Saher's main business is distribution, so the special rules for investing or financing entities do not apply.", { x: 0.6, y: 5.9, w: 12.1, h: 0.55, fontFace: B, fontSize: 14, color: P.grey, isTextBox: true, margin: 0 });
source(s, "IFRS 18 paras 47, 49–53, 59–61, 69–71, 78–83, B53–B54.");
s.addNotes("The core change. Operating is the residual category. Investing takes income from cash and cash equivalents, investments and associates. Financing takes interest on borrowings and, through a separate route, interest on lease liabilities. The three required subtotals are operating profit, profit before financing and income taxes, and profit for the year. We can keep presenting expenses by function, but must add a note of depreciation, amortisation, employee benefits, impairments and inventory write-downs by line item.");

// 8 MPMs and disclosures
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Investor measures will move inside the audited accounts", "Management-defined performance measures (MPMs) and other new disclosures");
card(s, 0.6, 1.9, 6.0, 4.45, "What counts as an MPM", "A subtotal used in public communications that shows management's view of performance and is not on the IFRS 18 exempt list.\n\nExempt (not MPMs): gross profit; operating profit before depreciation, amortisation and IAS 36 impairments.\n\nEach MPM needs, in one note: description, calculation, reconciliation, tax and NCI effect of each reconciling item.");
card(s, 6.75, 1.9, 5.95, 4.45, "Other new disclosures for Saher", "Expenses by nature note: depreciation 280, amortisation 20, employee benefits 1,150, write-downs 45, by function line.\n\nLine-by-line IAS 1 to IFRS 18 reconciliation for FY2027.\n\nMPMs in every quarterly report; adjusted EPS only in the notes.");
source(s, "IFRS 18 paras 83, 117–123, C3; IAS 34 para 16A(m); IAS 33 para 73B.");
s.addNotes("This is the governance point for the Committee. Any profit subtotal we use publicly that is not on the exempt list becomes an MPM and moves into the audited notes with a reconciliation and tax effects. Our current EBITDA includes investment income, so it is not the exempt subtotal; adjusted profit after tax is also an MPM. That is why we recommend a KPI decision on slide 14.");

// 9 Restated P&L
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Restated FY2026: operating profit 1,665, new subtotal 1,920", "Statement of profit or loss, Rs million");
const pl = [
  ["Revenue", "Operating", "18,000", "18,000"], ["Cost of sales", "Operating", "(14,400)", "(14,400)"], ["Distribution and administrative", "Operating", "(1,970)", "(1,970)"],
  ["Other income less other expenses (net)", "Operating", "215", "35"],
  ["Operating profit", "", "1,845", "1,665"], ["Bank and T-bill profit, dividends", "Investing", "(in other income)", "180"], ["Share of profit of associate", "Investing", "75", "75"],
  ["Profit before financing and income taxes", "", "–", "1,920"], ["Interest on borrowings and leases", "Financing", "(410)", "(410)"],
  ["Profit before taxation", "", "1,510", "1,510"], ["Taxation", "Income taxes", "(450)", "(450)"], ["Profit for the year", "", "1,060", "1,060"],
];
const bolds = new Set(["Operating profit", "Profit before financing and income taxes", "Profit before taxation", "Profit for the year"]);
s.addTable([tblHead(["Line item", "Category", "IAS 1", "IFRS 18"]).map((c, i) => (i > 1 ? { text: c.text, options: { ...c.options, align: "right" } } : c)),
  ...pl.map((r) => row(r, bolds.has(r[0]), bolds.has(r[0]) ? P.mint : P.white).map((c, i) => (i === 1 ? { text: c.text, options: { ...c.options, align: "left" } } : c)))],
  { x: 0.6, y: 1.8, w: 12.1, colW: [5.6, 2.1, 2.2, 2.2], rowH: 0.36, border: { type: "solid", pt: 0.5, color: "C9D6CF" }, valign: "middle" });
source(s, "Saher FY2026 figures; IFRS 18 paras 52–53, 59–61, 69–71, 75; full line-by-line version in CFO paper section 6.1 and the Excel template.");
s.addNotes("Under IAS 1, 'other income' of 310 and 'other expenses' of 95 netted to 215 inside operating profit. Under IFRS 18, 130 of the income (scrap 100 and the vehicle gain 30) and all 95 of expenses stay operating, a net 35; the 180 of bank, T-bill and dividend income moves to investing. The associate moves above financing. Profit before tax and profit are unchanged.");

// 10 Chart: key measures
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "The 180 that leaves operating profit also leaves EBITDA", "IAS 1 basis versus IFRS 18 basis, Rs million");
s.addChart(pres.charts.BAR, [
  { name: "IAS 1 basis", labels: ["Operating profit", "EBITDA", "Profit before tax", "Profit for the year"], values: [1845, 2145, 1510, 1060] },
  { name: "IFRS 18 basis", labels: ["Operating profit", "EBITDA", "Profit before tax", "Profit for the year"], values: [1665, 1965, 1510, 1060] },
], { x: 0.6, y: 1.8, w: 8.2, h: 4.7, barDir: "col", barGrouping: "clustered", chartColors: ["9DB5A8", P.green], showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelFontFace: "+mn-lt", dataLabelFormatCode: "#,##0",
  showLegend: true, legendPos: "t", legendFontSize: 13, legendFontFace: "+mn-lt", catAxisLabelFontSize: 13, catAxisLabelFontFace: "+mn-lt", valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" } });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.1, y: 1.9, w: 3.6, h: 4.4, fill: { color: P.pale }, line: { color: P.pale }, rectRadius: 0.08 });
s.addText([
  { text: "Why EBITDA falls", options: { bold: true, fontSize: 18, fontFace: H, color: P.dark, breakLine: true } },
  { text: "Today: 1,845 + D&A 300 = 2,145.", options: { breakLine: true } },
  { text: "IFRS 18: 1,665 + 280 + 20 = 1,965.", options: { breakLine: true } },
  { text: "The 1,965 subtotal is exempt from MPM disclosure. Keeping 2,145 would make it an audited MPM reconciled by adding back 140 + 40.", options: {} },
], { x: 9.35, y: 2.05, w: 3.15, h: 4.1, fontFace: B, fontSize: 15, color: P.ink, paraSpaceAfter: 8, valign: "top", isTextBox: true, margin: 0 });
source(s, "Saher FY2026; IFRS 18 paras 117–118(b), 123; IFRS 18 Feedback Statement (2024), p. 24.");
s.addNotes("Operating profit and EBITDA both fall by exactly 180, the investment income. Profit before tax and profit are untouched. The IASB lists operating profit before depreciation, amortisation and impairments as a subtotal that is not an MPM, and chose not to call it EBITDA, so we recommend a descriptive label.");

// 11 Covenant
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Covenant headroom falls 36% with no change in the business", "Term loan covenant: EBITDA at least 4 times finance costs (410)");
s.addChart(pres.charts.BAR, [{ name: "Cover", labels: ["Current basis", "IFRS 18 basis", "Covenant minimum"], values: [5.23, 4.79, 4.0] }], {
  x: 0.6, y: 1.8, w: 6.2, h: 4.6, barDir: "bar", chartColors: ["9DB5A8", P.amber, P.red], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0.00"x"', dataLabelFontSize: 14, dataLabelFontFace: "+mn-lt",
  showLegend: false, catAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt", valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 6, valGridLine: { style: "none" }, catGridLine: { style: "none" }, catAxisOrientation: "maxMin" });
s.addTable([tblHead(["Measure", "Current", "IFRS 18"]).map((c, i) => (i ? { text: c.text, options: { ...c.options, align: "right" } } : c)),
  row(["EBITDA", "2,145", "1,965"]), row(["Minimum (4 × 410)", "1,640", "1,640"]), row(["Headroom", "505", "325"], true, P.mint),
  row(["EBITDA fall before breach", "23.5%", "16.5%"]), row(["Finance costs at breach", "536", "491"])],
  { x: 7.2, y: 1.9, w: 5.5, colW: [2.9, 1.3, 1.3], rowH: 0.48, border: { type: "solid", pt: 0.5, color: "C9D6CF" }, valign: "middle" });
s.addText("Whether the test moves depends on the loan agreement's definition (not yet reviewed). Fixed formula or frozen GAAP: no change. 'Operating profit as reported': the IFRS 18 column applies.", { x: 7.2, y: 5.0, w: 5.5, h: 1.3, fontFace: B, fontSize: 14, color: P.ink, valign: "top", isTextBox: true, margin: 0 });
source(s, "Saher FY2026; IFRS 18 para 118(b); CFO paper section 6.2.");
s.addNotes("Still compliant on either basis, but headroom falls from 505 to 325. On the IFRS 18 basis, a 16.5% fall in EBITDA or finance costs rising above 491 would breach, against 23.5% and 536 today. We have not yet seen the loan agreement. Decision 3 asks Treasury to agree the definition with the lender by 31 March 2027.");

// 12 Cash flow
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Operating cash flow rises by 220; total cash is unchanged", "Amended IAS 7: start from operating profit; interest paid to financing; interest and dividends received to investing");
s.addChart(pres.charts.BAR, [{ name: "Change", labels: ["Operating", "Investing", "Financing", "Net change in cash"], values: [220, 175, -395, 0] }], {
  x: 0.6, y: 1.9, w: 6.6, h: 4.5, barDir: "col", chartColors: [P.green], invertIfNegative: false, showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "+#,##0;-#,##0;0", dataLabelFontSize: 14, dataLabelFontFace: "+mn-lt",
  showLegend: false, catAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt", valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" } });
s.addTable([tblHead(["Cash flow item", "Moves from", "Moves to"]),
  row(["Interest paid 395", "Operating", "Financing"]).map((c) => ({ text: c.text, options: { ...c.options, align: "left" } })),
  row(["Interest received 135", "Operating", "Investing"]).map((c) => ({ text: c.text, options: { ...c.options, align: "left" } })),
  row(["Dividends received 40", "Operating", "Investing"]).map((c) => ({ text: c.text, options: { ...c.options, align: "left" } })),
  row(["Dividends paid 300", "Financing", "No change"]).map((c) => ({ text: c.text, options: { ...c.options, align: "left" } }))],
  { x: 7.5, y: 1.9, w: 5.2, colW: [2.3, 1.45, 1.45], rowH: 0.5, border: { type: "solid", pt: 0.5, color: "C9D6CF" }, valign: "middle" });
s.addText("Net cash from operating activities: 950 → 1,170 (working capital and tax paid are illustrative; the 220 change is not).", { x: 7.5, y: 4.75, w: 5.2, h: 1.0, fontFace: B, fontSize: 14, color: P.ink, valign: "top", isTextBox: true, margin: 0 });
source(s, "IAS 7 paras 18(b), 20, 31, 33A, 34A (as amended by IFRS 18); Saher FY2026 cash flow facts.");
s.addNotes("Two changes. The indirect method now starts from operating profit rather than profit before tax. And for a company like Saher, interest paid must be financing, interest and dividends received must be investing. Result: operating cash flow up 220, investing up 175, financing down 395. No change in total cash.");

// 13 Investor messaging
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Without explanation, analysts may misread the new figures", "What changes and what does not in investor briefings");
const bl = (arr) => arr.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < arr.length - 1 } }));
[[0.6, "Changes", "FDF1E0", ["Operating profit −10% (margin 10.3% → 9.3%)", "EBITDA 2,145 → 1,965 if we adopt the IFRS 18 subtotal", "Operating cash flow +23%", "Adjusted profit after tax (1,039) becomes an audited MPM: gain 30 less tax 9 at an assumed 29%"]],
 [6.75, "Does not change", P.pale, ["Revenue and gross profit", "Profit before tax 1,510 and profit 1,060", "EPS and the tax charge", "Total cash and dividend capacity"]]].forEach(([x, h, f, items]) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.9, w: 5.95, h: 3.3, fill: { color: f }, line: { color: f }, rectRadius: 0.08 });
  s.addText(h, { x: x + 0.3, y: 2.05, w: 5.4, h: 0.5, fontFace: H, fontSize: 18, bold: true, color: P.dark, isTextBox: true, margin: 0 });
  s.addText(bl(items), { x: x + 0.3, y: 2.65, w: 5.4, h: 2.4, fontFace: B, fontSize: 16, color: P.ink, paraSpaceAfter: 6, valign: "top", isTextBox: true, margin: 0 });
});
const steps = ["FY2027 annual report: disclose expected impact (IAS 8)", "Board approves KPI set by 30 Jun 2027", "Analyst briefing before Q1 FY2028 results"];
steps.forEach((t, i) => {
  const x = 0.6 + i * 4.1;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.45, w: 3.9, h: 0.95, fill: { color: P.green }, line: { color: P.green }, rectRadius: 0.08 });
  s.addText((i + 1) + ". " + t, { x: x + 0.2, y: 5.45, w: 3.5, h: 0.95, fontFace: B, fontSize: 15, bold: true, color: P.white, valign: "middle", isTextBox: true, margin: 0 });
});
source(s, "IFRS 18 paras 117–123, B141 (via BDO, secondary); IAS 8 paras 30–31; CFO paper section 6.4.");
s.addNotes("The risk here is perception. Without explanation the market sees lower operating profit and higher operating cash flow. Plan: disclose the expected impact in the FY2027 annual report as IAS 8 requires, and hold an analyst briefing before the first IFRS 18 quarter. The tax rate of 29% is an assumption for illustration; Tax will confirm.");

// 14 Decisions
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Decisions required from the Audit Committee today", "Each resolution is drafted for the minutes");
const dec = [
  ["Approve the classification judgements", "WPPF/WWF operating; T-bills investing; exchange differences follow the item; no 'other' lines. Subject to external auditor agreement by 31 Mar 2027."],
  ["Recommend the KPI set to the Board", "Headline: operating profit before D&A (1,965). Retire current EBITDA or keep it as an MPM. Keep adjusted PAT only as an audited MPM. Board decision by 30 Jun 2027."],
  ["Mandate covenant engagement", "Treasury to obtain the loan agreement and agree in writing an EBITDA definition unaffected by IFRS 18, by 31 Mar 2027."],
  ["Approve plan, budget and no early adoption", "Ledger tagging by 28 Feb 2027, restated quarters by 31 May 2027, parallel run by 30 Sep 2027; budget for ERP and audit work; quarterly progress reports to this Committee."],
];
dec.forEach((d, i) => {
  const x = 0.6 + (i % 2) * 6.15, y = 1.85 + Math.floor(i / 2) * 2.4;
  card(s, x, y, 5.95, 2.2, d[0], d[1], { num: i + 1, numColor: P.amber });
});
source(s, "CFO paper section 7 (recommendations 1–9); Implementation Manual sections 1.3 and 2.3.");
s.addNotes("These four resolutions are what we need. One: approve the judgements, subject to the auditor. Two: recommend the KPI set to the Board. Three: mandate Treasury to agree the covenant definition. Four: approve the plan and budget, and confirm we will not early adopt. Dates match the CFO paper and the implementation manual.");

// 15 Risks
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Key risks are in contracts, data and communication", "Rated before mitigation");
const rk = [
  ["Covenant definition follows reported figures", "High", "Medium", "Lender agreement by 31 Mar 2027"],
  ["Comparative data not captured (Q1–Q2 FY2027 closed)", "High", "High", "Retrospective re-tagging by 28 Feb 2027"],
  ["Market misreads lower operating profit", "Medium", "Medium", "IAS 8 disclosure; analyst briefing"],
  ["MPM disclosures incomplete or not audit-ready", "Medium", "Medium", "Decide KPI set early; Tax sign-off"],
  ["Auditor disagrees with a judgement (e.g. WPPF)", "Low", "Medium", "Agree policy paper by 31 Mar 2027"],
  ["Local rules unclear (Fourth Schedule, early adoption)", "Medium", "Low", "Confirm with SECP or ICAP by 31 Mar 2027"],
];
const rc = (v) => (v === "High" ? "F4C7C3" : v === "Medium" ? "FDE7C4" : "D8F3DC");
s.addTable([tblHead(["Risk", "Impact", "Likelihood", "Mitigation"]),
  ...rk.map((r) => r.map((c, j) => ({ text: c, options: { fontFace: B, fontSize: 14, color: P.ink, fill: { color: j === 1 || j === 2 ? rc(c) : P.white }, align: j === 1 || j === 2 ? "center" : "left" } })))],
  { x: 0.6, y: 1.8, w: 12.1, colW: [5.0, 1.4, 1.5, 4.2], rowH: 0.62, border: { type: "solid", pt: 0.5, color: "C9D6CF" }, valign: "middle" });
source(s, "CFO paper sections 3, 6 and 7; Implementation Manual sections 1.3–1.4.");
s.addNotes("The highest combined risk is data: two FY2027 quarters are closed under IAS 1 and must be re-tagged. The covenant has the largest potential impact. All mitigations fall due by March 2027 except the market communication, which runs to the first IFRS 18 quarter.");

// 16 Next steps
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Next steps: most of the work must be done before June 2027", "Owner and deadline for each step");
const ns = [["31 Jan 2027", "Training for finance, treasury and IR", "CFO"], ["28 Feb 2027", "Ledger tagged by category and nature; Q1–Q2 FY2027 re-tagged", "Mgmt Accounts / IT"], ["31 Mar 2027", "Lender, auditor and SECP/ICAP points closed", "Treasury / CFO / Co. Sec."], ["31 May 2027", "Q1–Q3 FY2027 restated with the template", "Financial Reporting"], ["30 Jun 2027", "Board approves KPIs; FY2027 report discloses impact", "Board / CFO"], ["30 Sep 2027", "Full FY2027 restated and reconciled; first IFRS 18 quarter", "Financial Reporting"]];
ns.forEach((n, i) => {
  const x = 0.6 + (i % 3) * 4.1, y = 1.85 + Math.floor(i / 3) * 2.3;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.9, h: 2.1, fill: { color: P.pale }, line: { color: P.pale }, rectRadius: 0.08 });
  s.addText(n[0], { x: x + 0.25, y: y + 0.15, w: 3.4, h: 0.5, fontFace: H, fontSize: 18, bold: true, color: P.green, isTextBox: true, margin: 0 });
  s.addText(n[1], { x: x + 0.25, y: y + 0.65, w: 3.4, h: 0.95, fontFace: B, fontSize: 15, color: P.ink, valign: "top", isTextBox: true, margin: 0 });
  s.addText(n[2], { x: x + 0.25, y: y + 1.6, w: 3.4, h: 0.35, fontFace: B, fontSize: 13, italic: true, color: P.grey, isTextBox: true, margin: 0 });
});
source(s, "Implementation Manual section 1.3 and checklist; CFO paper section 7.");
s.addNotes("Six milestones. Quarterly progress reports to this Committee from the next meeting. The FY2027 annual report will carry the IAS 8 disclosure of the expected impact.");

// 17 Sources
s = pres.addSlide({ masterName: "CONTENT" });
title(s, "Sources and items not verified");
s.addText([
  { text: "Primary sources", options: { bold: true, fontSize: 16, color: P.dark, breakLine: true } },
  { text: "IFRS 18 (IASB, 2024): paras 41–43, 47–61, 69–75, 78–84, 117–125, B53–B54, C1–C6", options: { bullet: true, breakLine: true } },
  { text: "IAS 7 paras 18(b), 20, 31–34A; IAS 8 paras 28(f), 30–31; IAS 33 para 73B; IAS 34 paras 10, 16A(m)", options: { bullet: true, breakLine: true } },
  { text: "SECP S.R.O. 2444(I)/2025, 12 December 2025", options: { bullet: true, breakLine: true } },
  { text: "IFRS Foundation: press release 9 April 2024; IFRS 18 Feedback Statement; Pakistan jurisdiction profile", options: { bullet: true, breakLine: true } },
  { text: "Secondary: KPMG First Impressions (2024); BDO (2024); EY (2026); KPMG Pakistan newsletter Q4 2025", options: { bullet: true } },
], { x: 0.6, y: 1.4, w: 6.2, h: 5.0, fontFace: B, fontSize: 14, color: P.ink, paraSpaceAfter: 6, valign: "top", isTextBox: true, margin: 0 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.1, y: 1.4, w: 5.6, h: 3.4, fill: { color: "FDF1E0" }, line: { color: "FDF1E0" }, rectRadius: 0.08 });
s.addText([
  { text: "Not verified", options: { bold: true, fontSize: 16, color: P.dark, breakLine: true } },
  { text: "IFRS 18 paras B65–B66 and B141 read only in firm publications", options: { bullet: true, breakLine: true } },
  { text: "SECP position on early adoption and the Fourth Schedule", options: { bullet: true, breakLine: true } },
  { text: "Loan agreement EBITDA definition", options: { bullet: true, breakLine: true } },
  { text: "Assumptions: 29% tax rate; working capital (355); tax paid (410); function split of depreciation and employee benefits", options: { bullet: true } },
], { x: 7.35, y: 1.6, w: 5.1, h: 3.0, fontFace: B, fontSize: 14, color: P.ink, paraSpaceAfter: 6, valign: "top", isTextBox: true, margin: 0 });
s.addText("Full references with URLs: CFO paper and Implementation Manual reference lists.", { x: 7.1, y: 5.0, w: 5.6, h: 0.6, fontFace: B, fontSize: 14, italic: true, color: P.grey, isTextBox: true, margin: 0 });
s.addNotes("Full references with URLs are in the CFO paper and the implementation manual. Items not verified are listed for transparency; none affects the decisions sought today.");

pres.writeFile({ fileName: OUT }).then(() => console.log("written", OUT));
