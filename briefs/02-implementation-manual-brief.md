# Brief 2: IFRS 18 Implementation Manual and Excel template

## 1. Outcome
A working manual the Saher finance team can follow to deliver IFRS 18 from the FY2028 first annual report (and the FY2027 restated comparatives), plus an Excel template that performs the line-item mapping, comparative restatement, IAS 7 reclassification, specified-expenses note and MPM reconciliation with live formulas. Done well means a team member who has not read the standard can do the work, knows who does what by when, and every figure agrees with the CFO paper.

**Done when:** the manual is 3,000–4,500 words (body including tables, excluding the checklist, glossary, references and not-verified list; definition amended in grading round 1, see grading/manual-grading.md), covers all seven required items, every figure equals the CFO paper and the Excel template (checks in the template show zero differences), all citations trace to `research/sources.md`, and every graded area scores at least 9.5/10.

## 2. Context
- **Reader:** financial reporting team, management accountants, treasury, IT/ERP, investor relations. Practitioners; need steps, owners and templates.
- **Why it matters:** comparative data for FY2027 must be captured from 1 July 2026; quarterly reports under IAS 34 follow the same rules from Q1 FY2028.
- **Work from:** Saher facts (`data/`), `research/sources.md`.
- **Winning sources:** text of IFRS 18, IAS 7, IAS 34, IAS 33 (as amended) and SECP S.R.O. 2444(I)/2025. If silent, document the judgement as a policy proposal for CFO/auditor sign-off.
- **Must agree with:** `paper/Saher_IFRS18_CFO_Paper.md` (dates, classifications, restated figures, EBITDA, covenant, recommendations).

## 3. Format
- Files: `manual/Saher_IFRS18_Implementation_Manual.md` (later `.docx`); `manual/Saher_IFRS18_Template.xlsx`.
- Structure: purpose and scope; roles; 1 transition timetable; 2 line-item mapping; 3 worked comparative restatement and new disclosures; 4 cash flow changes; 5 quarterly reporting; 6 implementation checklist; 7 glossary; using the Excel template; references; not-verified list.
- Citations: short form in text; full reference list.
- Excel: input sheet (blue inputs), mapping, restated P&L, reconciliation (C3), specified expenses (para 83), MPM note (paras 122–123), cash flow, covenant, checks sheet. Formulas, not hard-coded results.

## 4. Constraints
- Same citation and no-invention rules as Brief 1. Use Saher's figures only; label every assumption.
- Claude may decide alone: template layout, owners by role (not by name), task sequencing, illustrative splits (flagged).
- Must ask Jazzy: changes to Saher facts or scope.
- Grade each round per area with evidence, improve, repeat to ≥9.5, commit each round.

## 5. Pass/fail checks
1. Word count 3,000–4,500 (body including tables; excluding checklist, glossary, references, not-verified list).
2. All seven required items present (timetable, mapping, worked restatement + disclosures, cash flow, quarterly, checklist + glossary, Excel template).
3. Every Saher line item from the screenshots is mapped (13 components of other income/expenses and finance costs split out).
4. Figures equal the CFO paper; Excel check sheet all zero; formulas recalculate without errors.
5. Citations trace to sources.md; reference list and not-verified list present.

## 6. Graded areas
| Area | 10/10 means |
|---|---|
| A. Technical accuracy | Requirements and transition rules stated correctly, including C2–C6, IAS 7 34A, IAS 34 10 and 16A(m). |
| B. Citation quality | As Brief 1. |
| C. Operational usability | Each step has owner, input, output, deadline; a new team member could execute it. |
| D. Worked example completeness | Full restated P&L, C3 reconciliation, para 83 note, MPM note with tax effects, cash flow before/after, covenant computation. |
| E. Consistency | No contradiction with the paper; Excel and manual agree to the rupee. |
| F. Excel template quality | Clear inputs, formulas, checks, readable formatting, no errors, reusable for FY2027 actuals. |
