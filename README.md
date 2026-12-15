# Assignment-01: IFRS 18 Presentation and Disclosure in Financial Statements

Three deliverables on Saher Distributors Limited's move from IAS 1 to IFRS 18 (fictional PSX-listed company, 30 June year-end).

| Folder | Contents |
|---|---|
| `briefs/` | Four-part brief for each deliverable (outcome, context, format, constraints, pass/fail checks, graded areas) |
| `research/` | Source register with verified paragraph references |
| `data/` | Saher company facts (screenshots supplied) |
| `paper/` | CFO paper (Markdown) |
| `manual/` | Implementation Manual (Markdown) and Excel template |
| `deck/` | Audit Committee deck source and build script |
| `grading/` | Grading log for each improvement round |
| `final/` | Final .docx and .pptx files |

## Final deliverables (`final/`)

| File | What it is |
|---|---|
| `Saher_IFRS18_CFO_Paper.docx` | CFO briefing paper (≈2,300 words), from `paper/Saher_IFRS18_CFO_Paper.md` |
| `Saher_IFRS18_Implementation_Manual.docx` | Finance team manual, from `manual/Saher_IFRS18_Implementation_Manual.md` |
| `Saher_IFRS18_Template.xlsx` | Excel restatement template (all 8 checks show OK with FY2026 data) |
| `Saher_IFRS18_Audit_Committee.pptx` | 17-slide Audit Committee deck with speaker notes |

## Rebuilding
- Excel: `python3 manual/build_template.py`
- Deck: `NODE_PATH=<folder with pptxgenjs> node deck/build_deck.js`
- Word: `pandoc <file>.md -f gfm -o final/<file>.docx --reference-doc=<styled reference.docx>`

Grading logs for every improvement round are in `grading/`.
