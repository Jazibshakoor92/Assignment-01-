# Brief 1: CFO paper on IFRS 18

## 1. Outcome
A decision-ready briefing paper for the CFO of Saher Distributors Limited that explains what IFRS 18 changes, when it bites for a 30 June year-end in Pakistan, what Saher's FY2026 results look like when re-presented under IFRS 18, and what the CFO should decide now. Done well means: every technical claim is cited to a paragraph or page; every number reconciles to Saher's FY2026 figures; the effect on EBITDA, the loan covenant and investor briefings is quantified; and the recommendations are specific (owner, deadline).

**Done when:** the paper is 2,000–3,000 words (body, excluding tables and references), covers all seven required topics in order, every number ties to the restated statements, every IFRS/IAS/SECP/ICAP statement carries a citation found in `research/sources.md`, and it scores at least 9.5/10 in every graded area below.

## 2. Context
- **Reader:** CFO (qualified accountant, time-poor). Wants consequences and decisions, not a summary of the standard.
- **Why it matters:** IFRS 18 changes Saher's headline "operating profit", its cash flow presentation and the EBITDA it gives lenders and investors. The comparative year (FY2027) began on 1 July 2026, so data capture is already due.
- **Work from:** Saher facts in `data/` (three screenshots, FY2026, Rs million); `research/sources.md`.
- **Winning sources:** the text of IFRS 18 (and IAS 7/IAS 34/IAS 33 as amended) and SECP S.R.O. 2444(I)/2025. Firm publications only corroborate. Where the standards are silent (e.g. covenant definitions, WPPF classification), state the judgement, the reason and that it needs auditor agreement; do not present it as a requirement.
- **Earlier files to agree with:** none (this is the first deliverable; the manual and deck must agree with it).

## 3. Format
- File: `paper/Saher_IFRS18_CFO_Paper.md` (Markdown), later `final/Saher_IFRS18_CFO_Paper.docx`.
- Structure: title block; executive summary (≤200 words, key numbers); sections 1–7 matching the seven required topics; appendix with restated P&L, reconciliation, cash flow and MPM note; reference list; "Items not verified" list.
- Citations: short form in text, e.g. (IFRS 18 para 69; S.R.O. 2444(I)/2025). Full references at the end. Secondary sources flagged as such.
- Numbers: Rs million, one source of truth (`manual/Saher_IFRS18_Template.xlsx` later reproduces them).

## 4. Constraints
- Cite every factual statement about IFRS 18, IAS 7, SECP and ICAP with paragraph or page numbers; prefer IFRS Foundation, SECP, ICAP; never invent paragraph numbers, references or quotations.
- Use only Saher's figures from the screenshots; any assumption (tax rate, working capital, expense splits) must be labelled "assumption" and listed.
- Claude may decide alone: structure, classification judgements consistent with IFRS 18 (flagged), wording, illustrative assumptions.
- Claude must ask Jazzy: any change to Saher's given facts; any change of scope or word limits.
- Grading process: grade every round honestly out of 10 per area with evidence; improve; repeat until every area ≥9.5; commit each round with a meaningful message.

## 5. Pass/fail checks
1. Word count 2,000–3,000 (body).
2. All seven required topics present as sections.
3. Every IFRS/IAS/SECP/ICAP statement cited; every citation appears in the reference list and in `research/sources.md`.
4. Restated P&L totals: revenue 18,000; operating profit 1,665; PBFIT 1,920; PBT 1,510; profit 1,060.
5. Cash flow reclassification nets to zero change in total cash.
6. Reference list and "not verified" list present.
7. No invented paragraph numbers (spot-check against sources.md).

## 6. Graded areas (what 10/10 means)
| Area | 10/10 means |
|---|---|
| A. Technical accuracy | Every statement of the requirements is correct and precise, including exceptions (specified main business activities, 118(b) exemption, C3–C5 transition). No over-statements. |
| B. Citation quality | Paragraph/page cited for each claim; primary source preferred; limitations disclosed; reference list complete and consistent. |
| C. Application to Saher | Every Saher line item classified with reason; numbers reconcile; judgements identified; timeline uses Saher's actual dates. |
| D. Business impact analysis | EBITDA, covenant headroom, investor messaging and quarterly reporting quantified and interpreted, including what is and is not changing (profit, cash). |
| E. Recommendations | Specific, prioritised, owned and dated; follow from the analysis; include what needs auditor/lender/SECP engagement. |
| F. Clarity for CFO | Executive summary gives the answer in under a minute; plain language; tables where better than prose; within word limit. |
