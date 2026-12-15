"""Builds manual/Saher_IFRS18_Template.xlsx (IFRS 18 restatement template for Saher)."""
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule

OUT = "manual/Saher_IFRS18_Template.xlsx"
wb = Workbook()
BLUE = Font(color="0000FF")
BOLD = Font(bold=True)
HDR = PatternFill("solid", fgColor="1F4E79")
HFONT = Font(bold=True, color="FFFFFF")
SUB = PatternFill("solid", fgColor="DDEBF7")
INP = PatternFill("solid", fgColor="FFF2CC")
thin = Side(style="thin", color="BFBFBF")
BOX = Border(top=thin, bottom=thin, left=thin, right=thin)
NUM = '#,##0;(#,##0);"–"'
RATIO = '0.00"x"'
PCT = '0.0%'

def header(ws, row, labels, widths=None):
    for i, l in enumerate(labels, 1):
        c = ws.cell(row=row, column=i, value=l)
        c.fill, c.font = HDR, HFONT
        c.alignment = Alignment(wrap_text=True, vertical="center")
    if widths:
        for i, w in enumerate(widths, 1):
            ws.column_dimensions[chr(64 + i)].width = w

def title(ws, text, note):
    ws["A1"] = text; ws["A1"].font = Font(bold=True, size=14, color="1F4E79")
    ws["A2"] = note; ws["A2"].font = Font(italic=True, color="595959")

# ---------- ReadMe ----------
ws = wb.active; ws.title = "ReadMe"
title(ws, "Saher Distributors Limited – IFRS 18 restatement template", "Rs million. Companion to the IFRS 18 Implementation Manual (section 8).")
rows = [
    ("Purpose", "Re-present a year's IAS 1 statement of profit or loss and cash flow under IFRS 18 and amended IAS 7, and produce the C3 reconciliation, para 83 note, MPM note and covenant test."),
    ("Pre-loaded data", "FY2026 (year ended 30 June 2026) as supplied, used as a dry run. Replace with FY2027 actuals for the real comparative."),
    ("Colour code", "Yellow cells with blue text are inputs. Everything else is a formula. Do not overwrite formulas."),
    ("Step 1", "Inputs: enter each P&L component, its IAS 1 line and its IFRS 18 category (drop-down)."),
    ("Step 2", "Inputs: enter specified expenses by function, cash flow items and assumptions."),
    ("Step 3", "Review Restated_PL, C3_Reconciliation, Note83, MPM_Note, CashFlow and Covenant."),
    ("Step 4", "Checks must all show OK before figures are used. Any 'CHECK' needs investigating."),
    ("Sources", "IFRS 18 paras 47, 52–53, 59–61, 69–71, 82–83, 117–123, C3; IAS 7 paras 18(b), 33A, 34A. See the manual's reference list."),
    ("Quarterly use", "Load the quarter's (or year-to-date) components instead of annual figures; run the current and the restated comparative periods in separate copies (manual section 5)."),
    ("Assumptions", "Tax rate 29%, working capital outflow 355, income tax paid 410 and the functional split of depreciation and employee benefits are illustrative, not Saher data."),
]
for i, (a, b) in enumerate(rows, 4):
    ws.cell(row=i, column=1, value=a).font = BOLD
    ws.cell(row=i, column=2, value=b).alignment = Alignment(wrap_text=True)
r0 = 4 + len(rows) + 1
ws.cell(row=r0, column=1, value="Sign-off").font = Font(bold=True, size=12, color="1F4E79")
for k, lab in enumerate(["Period (e.g. FY2027, Q1 FY2028)", "Prepared by / date", "Reviewed by / date", "All checks OK? (Yes/No)", "Category changes since last period (explain)"]):
    ws.cell(row=r0 + 1 + k, column=1, value=lab).alignment = Alignment(wrap_text=True)
    c = ws.cell(row=r0 + 1 + k, column=2); c.fill = INP; c.font = BLUE; c.border = BOX
ws.cell(row=r0 + 1, column=2, value="FY2026 dry run")
ws.cell(row=r0 + 4, column=2, value='=IF(COUNTIF(Checks!C5:C12,"OK")=8,"Yes","No")').font = BOLD
ws.column_dimensions["A"].width = 30; ws.column_dimensions["B"].width = 110

# ---------- Inputs ----------
ws = wb.create_sheet("Inputs")
title(ws, "Inputs: P&L components and IFRS 18 mapping", "One row per component. Amounts signed: income +, expense −.")
header(ws, 4, ["#", "IAS 1 line item", "Component", "Amount", "IFRS 18 category", "IFRS 18 line item", "Reason", "Reference"],
       [5, 28, 42, 11, 16, 42, 52, 18])
comp = [
    ("Revenue", "Sales of packaged food and personal care products", 18000, "Operating", "Revenue", "Main business activity; residual category", "IFRS 18.52"),
    ("Cost of sales", "Purchases, freight-in, warehouse costs, inventory write-downs 45", -14400, "Operating", "Cost of sales", "Operating expense by function", "IFRS 18.52, 82"),
    ("Distribution costs", "Delivery fleet, sales staff, depreciation of vehicles", -1350, "Operating", "Distribution costs", "Operating expense by function", "IFRS 18.52"),
    ("Administrative expenses", "Head office staff, rent, IT, amortisation of software", -620, "Operating", "Administrative expenses", "Operating expense by function", "IFRS 18.52"),
    ("Other income", "Profit on bank deposits and T-bills", 140, "Investing", "Profit on bank deposits and T-bills", "Cash equivalents / assets with independent return", "IFRS 18.53"),
    ("Other income", "Dividends from listed shares", 40, "Investing", "Dividend income", "Investment generating independent return", "IFRS 18.53"),
    ("Other income", "Gain on disposal of delivery vehicles", 30, "Operating", "Scrap sales and gain on disposal of vehicles", "Assets used in operations", "IFRS 18.52"),
    ("Other income", "Scrap sales", 100, "Operating", "Scrap sales and gain on disposal of vehicles", "Arises from operations", "IFRS 18.52"),
    ("Other expenses", "Workers' Profit Participation Fund and Workers' Welfare Fund", -70, "Operating", "Workers' Profit Participation and Welfare Funds", "Statutory profit-linked charge; judgement", "IFRS 18.52"),
    ("Other expenses", "Exchange loss on amounts owed to a foreign supplier", -25, "Operating", "Exchange loss on supplier payables", "Follows the operating payable", "IFRS 18.B65 (secondary)"),
    ("Finance costs", "Interest on running finance and term loan", -350, "Financing", "Interest on borrowings", "Liability that only raises finance", "IFRS 18.59(a), 60"),
    ("Finance costs", "Interest on lease liabilities", -60, "Financing", "Interest on lease liabilities", "Other liability; interest identified by IFRS 16", "IFRS 18.59(b), 61, B53–B54"),
    ("Share of profit of associate", "30% equity-accounted logistics company", 75, "Investing", "Share of profit of associate", "Equity-accounted associate", "IFRS 18.53, 75"),
    ("Taxation", "Current and deferred tax", -450, "Income taxes", "Taxation", "IAS 12 income tax", "IFRS 18.47"),
]
FIRST = 5
for i, r in enumerate(comp):
    rr = FIRST + i
    ws.cell(row=rr, column=1, value=i + 1)
    for j, v in enumerate(r, 2):
        c = ws.cell(row=rr, column=j, value=v); c.border = BOX
        if j in (2, 3, 4, 5, 6):
            c.font = BLUE; c.fill = INP
    ws.cell(row=rr, column=4).number_format = NUM
LAST = FIRST + len(comp) - 1 + 6   # spare rows for extra components
for rr in range(FIRST + len(comp), LAST + 1):
    for j in range(2, 7):
        ws.cell(row=rr, column=j).fill = INP; ws.cell(row=rr, column=j).font = BLUE
    ws.cell(row=rr, column=4).number_format = NUM
dv = DataValidation(type="list", formula1='"Operating,Investing,Financing,Income taxes,Discontinued operations"', allow_blank=True)
ws.add_data_validation(dv); dv.add(f"E{FIRST}:E{LAST}")
R = lambda col: f"Inputs!${col}${FIRST}:${col}${LAST}"
AMT, CAT, OLD, NEW = R("D"), R("E"), R("B"), R("F")

# Other inputs
o = LAST + 3
ws.cell(row=o, column=2, value="Other inputs").font = BOLD
others = [
    ("dep", "Depreciation (total)", 280), ("amort", "Amortisation (total)", 20),
    ("imp", "Impairment losses within IAS 36 (total)", 0), ("emp", "Employee benefits (total)", 1150),
    ("wd", "Inventory write-downs (total)", 45),
    ("ip", "Interest paid", 395), ("ir", "Interest received", 135), ("dr", "Dividends received", 40), ("dp", "Dividends paid", 300),
    ("wc", "Working capital movement (assumption; outflow negative)", -355), ("tp", "Income tax paid (assumption)", 410),
    ("tax", "Statutory tax rate for MPM tax effects (assumption)", 0.29),
    ("mult", "Covenant: minimum EBITDA / finance costs", 4),
    ("gain", "Gain on disposal excluded from Adjusted PAT", 30),
    ("nci", "Non-controlling interest share of reconciling items", 0),
    ("oldop", "IAS 1 'Operating profit' as reported", 1845), ("oldpbt", "IAS 1 profit before taxation as reported", 1510),
    ("oldebitda", "EBITDA as reported to investors", 2145),
]
NAMES = {}
for k, (key, label, val) in enumerate(others):
    rr = o + 1 + k
    ws.cell(row=rr, column=2, value=label)
    c = ws.cell(row=rr, column=4, value=val); c.font = BLUE; c.fill = INP; c.border = BOX
    c.number_format = PCT if key == "tax" else (RATIO if key == "mult" else NUM)
    NAMES[key] = f"Inputs!$D${rr}"

# Specified expenses by function
s0 = o + len(others) + 3
ws.cell(row=s0, column=2, value="Specified expenses by function (para 83). * = illustrative split").font = BOLD
header_row = s0 + 1
for j, l in enumerate(["Nature", "Cost of sales", "Distribution", "Administrative"], 2):
    c = ws.cell(row=header_row, column=j, value=l); c.fill = HDR; c.font = HFONT
spec = [("Depreciation", 60, 190, 30), ("Amortisation", 0, 0, 20), ("Employee benefits", 250, 500, 400),
        ("Impairment losses (IAS 36)", 0, 0, 0), ("Inventory write-downs", 45, 0, 0)]
SPEC = {}
for k, (n, a, b, c_) in enumerate(spec):
    rr = header_row + 1 + k
    ws.cell(row=rr, column=2, value=n)
    for j, v in enumerate((a, b, c_), 3):
        c = ws.cell(row=rr, column=j, value=v); c.font = BLUE; c.fill = INP; c.number_format = NUM; c.border = BOX
    SPEC[n] = rr
ws.freeze_panes = "A5"

# ---------- Restated_PL ----------
ws = wb.create_sheet("Restated_PL")
title(ws, "Statement of profit or loss – IFRS 18 presentation", "Formulas pull from Inputs. Subtotals per IFRS 18 paras 69–71.")
header(ws, 4, ["Line item", "Category", "IFRS 18", "IAS 1 (as reported)"], [48, 16, 14, 18])
layout = [
    ("Revenue", "Operating", "line"), ("Cost of sales", "Operating", "line"), ("Gross profit", None, "gp"),
    ("Distribution costs", "Operating", "line"), ("Administrative expenses", "Operating", "line"),
    ("Scrap sales and gain on disposal of vehicles", "Operating", "line"),
    ("Workers' Profit Participation and Welfare Funds", "Operating", "line"),
    ("Exchange loss on supplier payables", "Operating", "line"),
    ("Operating profit", "Operating", "subtotal"),
    ("Profit on bank deposits and T-bills", "Investing", "line"), ("Dividend income", "Investing", "line"),
    ("Share of profit of associate", "Investing", "line"),
    ("Profit before financing and income taxes", None, "pbfit"),
    ("Interest on borrowings", "Financing", "line"), ("Interest on lease liabilities", "Financing", "line"),
    ("Profit before taxation", None, "pbt"), ("Taxation", "Income taxes", "line"), ("Profit for the year", None, "pfy"),
]
PL = {}
for k, (name, cat, kind) in enumerate(layout):
    rr = 5 + k
    ws.cell(row=rr, column=1, value=name); ws.cell(row=rr, column=2, value=cat or "")
    if kind == "line":
        f = f'=SUMIFS({AMT},{NEW},A{rr})'
    elif kind == "gp":
        f = f"=C{PL['Revenue']}+C{PL['Cost of sales']}"
    elif kind == "subtotal":
        f = f'=SUMIFS({AMT},{CAT},"Operating")'
    elif kind == "pbfit":
        f = f'=C{PL["Operating profit"]}+SUMIFS({AMT},{CAT},"Investing")'
    elif kind == "pbt":
        f = f'=C{PL["Profit before financing and income taxes"]}+SUMIFS({AMT},{CAT},"Financing")'
    elif kind == "pfy":
        f = f'=C{PL["Profit before taxation"]}+SUMIFS({AMT},{CAT},"Income taxes")'
    ws.cell(row=rr, column=3, value=f).number_format = NUM
    if kind != "line":
        for j in range(1, 5):
            ws.cell(row=rr, column=j).font = BOLD; ws.cell(row=rr, column=j).fill = SUB
    PL[name] = rr
ws.cell(row=PL["Operating profit"], column=4, value=f"={NAMES['oldop']}").number_format = NUM
ws.cell(row=PL["Profit before taxation"], column=4, value=f"={NAMES['oldpbt']}").number_format = NUM
ws.cell(row=PL["Profit for the year"], column=4, value=f"={NAMES['oldpbt']}+SUMIFS({AMT},{CAT},\"Income taxes\")").number_format = NUM
n = 5 + len(layout) + 1
ws.cell(row=n, column=1, value="Operating margin").font = BOLD
ws.cell(row=n, column=3, value=f"=C{PL['Operating profit']}/C{PL['Revenue']}").number_format = PCT
ws.cell(row=n, column=4, value=f"=D{PL['Operating profit']}/C{PL['Revenue']}").number_format = PCT
RP = lambda name: f"Restated_PL!$C${PL[name]}"

# ---------- C3_Reconciliation ----------
ws = wb.create_sheet("C3_Reconciliation")
title(ws, "Reconciliation of IAS 1 line items to IFRS 18 categories (IFRS 18 para C3)", "Required for the comparative period (FY2027) in the first IFRS 18 annual report.")
cats = ["Operating", "Investing", "Financing", "Income taxes"]
header(ws, 4, ["IAS 1 line item", "IAS 1 amount"] + cats + ["Total", "Difference"], [30, 14, 13, 13, 13, 13, 13, 12])
old_lines = ["Revenue", "Cost of sales", "Distribution costs", "Administrative expenses", "Other income", "Other expenses",
             "Finance costs", "Share of profit of associate", "Taxation"]
for k, ol in enumerate(old_lines):
    rr = 5 + k
    ws.cell(row=rr, column=1, value=ol)
    ws.cell(row=rr, column=2, value=f'=SUMIFS({AMT},{OLD},A{rr})').number_format = NUM
    for j, cat in enumerate(cats, 3):
        col = chr(64 + j)
        ws.cell(row=rr, column=j, value=f'=SUMIFS({AMT},{OLD},$A{rr},{CAT},{col}$4)').number_format = NUM
    ws.cell(row=rr, column=7, value=f"=SUM(C{rr}:F{rr})").number_format = NUM
    ws.cell(row=rr, column=8, value=f"=G{rr}-B{rr}").number_format = NUM
tr = 5 + len(old_lines)
ws.cell(row=tr, column=1, value="Profit for the year").font = BOLD
for j in range(2, 9):
    col = chr(64 + j)
    c = ws.cell(row=tr, column=j, value=f"=SUM({col}5:{col}{tr-1})"); c.number_format = NUM; c.font = BOLD; c.fill = SUB
ws.cell(row=tr + 2, column=1, value="IAS 1 'Operating profit' (Saher label)")
ws.cell(row=tr + 2, column=2, value=f"={NAMES['oldop']}").number_format = NUM
ws.cell(row=tr + 3, column=1, value="Of which now Operating")
ws.cell(row=tr + 3, column=2, value=f"={RP('Operating profit')}").number_format = NUM
ws.cell(row=tr + 4, column=1, value="Of which now Investing")
ws.cell(row=tr + 4, column=2, value=f'=SUMIFS({AMT},{OLD},"Other income",{CAT},"Investing")+SUMIFS({AMT},{OLD},"Other expenses",{CAT},"Investing")').number_format = NUM
C3_DIFF = f"C3_Reconciliation!$H${tr}"
C3_OP = (f"C3_Reconciliation!$B${tr+2}", f"C3_Reconciliation!$B${tr+3}", f"C3_Reconciliation!$B${tr+4}")

# ---------- Note83 ----------
ws = wb.create_sheet("Note83")
title(ws, "Note: specified expenses by nature (IFRS 18 para 83)", "Amount of each specified expense included in each function line item.")
header(ws, 4, ["Nature", "Cost of sales", "Distribution costs", "Administrative expenses", "Total", "Given total", "Difference"], [30, 15, 17, 22, 12, 12, 12])
given = {"Depreciation": NAMES["dep"], "Amortisation": NAMES["amort"], "Employee benefits": NAMES["emp"],
         "Impairment losses (IAS 36)": NAMES["imp"], "Inventory write-downs": NAMES["wd"]}
N83 = []
for k, (nname, rr_in) in enumerate(SPEC.items()):
    rr = 5 + k
    ws.cell(row=rr, column=1, value=nname)
    for j, col in enumerate("CDE", 2):
        ws.cell(row=rr, column=j, value=f"=Inputs!{col}{rr_in}").number_format = NUM
    ws.cell(row=rr, column=5, value=f"=SUM(B{rr}:D{rr})").number_format = NUM
    ws.cell(row=rr, column=6, value=f"={given[nname]}").number_format = NUM
    ws.cell(row=rr, column=7, value=f"=E{rr}-F{rr}").number_format = NUM
    N83.append(rr)
ws.cell(row=11, column=1, value="Splits by function other than amortisation and inventory write-downs are illustrative until the ledger captures them.").font = Font(italic=True)
N83_DIFF = f"SUM(Note83!G{N83[0]}:G{N83[-1]})"

# ---------- MPM_Note ----------
ws = wb.create_sheet("MPM_Note")
title(ws, "EBITDA and management-defined performance measures (IFRS 18 paras 117–123)", "")
ws.column_dimensions["A"].width = 62; ws.column_dimensions["B"].width = 14; ws.column_dimensions["C"].width = 14; ws.column_dimensions["D"].width = 14
r = 4
ws.cell(row=r, column=1, value="A. Operating profit before depreciation and amortisation (para 118(b) – not an MPM)").font = BOLD; r += 1
ws.cell(row=r, column=1, value="Operating profit"); ws.cell(row=r, column=2, value=f"={RP('Operating profit')}"); r += 1
ws.cell(row=r, column=1, value="Add: depreciation"); ws.cell(row=r, column=2, value=f"={NAMES['dep']}"); r += 1
ws.cell(row=r, column=1, value="Add: amortisation"); ws.cell(row=r, column=2, value=f"={NAMES['amort']}"); r += 1
ws.cell(row=r, column=1, value="Add: impairments within IAS 36"); ws.cell(row=r, column=2, value=f"={NAMES['imp']}"); r += 1
ws.cell(row=r, column=1, value="Operating profit before D&A (IFRS 18 basis)").font = BOLD
ws.cell(row=r, column=2, value=f"=SUM(B{r-4}:B{r-1})").font = BOLD; OPBDA = f"MPM_Note!$B${r}"; r += 2
ws.cell(row=r, column=1, value="B. 'EBITDA' as currently reported (would be an MPM)").font = BOLD; r += 1
header(ws, r, ["Reconciling item", "Amount", "Tax effect", "NCI effect"]); r += 1
e0 = r
ws.cell(row=r, column=1, value="Operating profit before D&A (most comparable para 118 subtotal)"); ws.cell(row=r, column=2, value=f"={OPBDA}"); r += 1
ws.cell(row=r, column=1, value="Add: profit on bank deposits and T-bills (investing)"); ws.cell(row=r, column=2, value=f"={RP('Profit on bank deposits and T-bills')}")
ws.cell(row=r, column=3, value=f"=-B{r}*{NAMES['tax']}"); ws.cell(row=r, column=4, value=f"=B{r}*{NAMES['nci']}"); r += 1
ws.cell(row=r, column=1, value="Add: dividend income (investing)"); ws.cell(row=r, column=2, value=f"={RP('Dividend income')}")
ws.cell(row=r, column=3, value=f"=-B{r}*{NAMES['tax']}"); ws.cell(row=r, column=4, value=f"=B{r}*{NAMES['nci']}"); r += 1
ws.cell(row=r, column=1, value="'EBITDA' (MPM)").font = BOLD; ws.cell(row=r, column=2, value=f"=SUM(B{e0}:B{r-1})").font = BOLD
OLD_EBITDA = f"MPM_Note!$B${r}"; r += 2
ws.cell(row=r, column=1, value="C. Adjusted profit after tax (MPM)").font = BOLD; r += 1
header(ws, r, ["Reconciling item", "Amount", "Tax effect", "NCI effect"]); r += 1
a0 = r
ws.cell(row=r, column=1, value="Profit for the year (most comparable subtotal, para 69(c))"); ws.cell(row=r, column=2, value=f"={RP('Profit for the year')}"); r += 1
ws.cell(row=r, column=1, value="Less: gain on disposal of delivery vehicles"); ws.cell(row=r, column=2, value=f"=-{NAMES['gain']}")
ws.cell(row=r, column=3, value=f"=-B{r}*{NAMES['tax']}"); ws.cell(row=r, column=4, value=f"=B{r}*{NAMES['nci']}"); r += 1
ws.cell(row=r, column=1, value="Add back: tax effect of the gain (statutory rate, para B141)"); ws.cell(row=r, column=2, value=f"=C{r-1}"); r += 1
ws.cell(row=r, column=1, value="Adjusted profit after tax (MPM)").font = BOLD; ws.cell(row=r, column=2, value=f"=SUM(B{a0}:B{r-1})").font = BOLD
APAT = f"MPM_Note!$B${r}"
for row in ws.iter_rows(min_row=4, max_row=r, min_col=2, max_col=4):
    for c in row: c.number_format = NUM
r += 2
ws.cell(row=r, column=1, value="Note wording must state the MPMs reflect management's view and may not be comparable with other entities' measures (para 122).").font = Font(italic=True)

# ---------- CashFlow ----------
ws = wb.create_sheet("CashFlow")
title(ws, "Statement of cash flows – IAS 7 before and after IFRS 18 amendments", "Indirect method. Amended IAS 7 paras 18(b), 33A, 34A.")
header(ws, 4, ["Item", "Current (IAS 1 / old IAS 7)", "IFRS 18 / amended IAS 7", "Change"], [56, 22, 22, 12])
fin = f'-SUMIFS({AMT},{CAT},"Financing")'
inv_other = f'SUMIFS({AMT},{OLD},"Other income",{CAT},"Investing")'
assoc = RP("Share of profit of associate")
gain = NAMES["gain"]
cf = [
    ("Starting point (PBT / operating profit)", f"={NAMES['oldpbt']}", f"={RP('Operating profit')}"),
    ("Depreciation and amortisation", f"={NAMES['dep']}+{NAMES['amort']}", f"={NAMES['dep']}+{NAMES['amort']}"),
    ("Finance costs", f"={fin}", "=0"),
    ("Investment income (bank profit, dividends)", f"=-{inv_other}", "=0"),
    ("Share of profit of associate", f"=-{assoc}", "=0"),
    ("Gain on disposal of vehicles (proceeds in investing)", f"=-{gain}", f"=-{gain}"),
    ("Working capital movement (assumption)", f"={NAMES['wc']}", f"={NAMES['wc']}"),
    ("Cash generated from operations", "SUM", "SUM"),
    ("Interest paid", f"=-{NAMES['ip']}", "=0"),
    ("Interest received", f"={NAMES['ir']}", "=0"),
    ("Dividends received", f"={NAMES['dr']}", "=0"),
    ("Income tax paid (assumption)", f"=-{NAMES['tp']}", f"=-{NAMES['tp']}"),
    ("Net cash from operating activities", "SUM2", "SUM2"),
    ("Investing: interest received", "=0", f"={NAMES['ir']}"),
    ("Investing: dividends received", "=0", f"={NAMES['dr']}"),
    ("Financing: interest paid", "=0", f"=-{NAMES['ip']}"),
    ("Financing: dividends paid", f"=-{NAMES['dp']}", f"=-{NAMES['dp']}"),
    ("Net effect of these items on cash", "TOT", "TOT"),
]
CF = {}
for k, (lab, a, b) in enumerate(cf):
    rr = 5 + k; CF[lab] = rr
    ws.cell(row=rr, column=1, value=lab)
    for col, f in (("B", a), ("C", b)):
        if f == "SUM": f = f"=SUM({col}5:{col}{rr-1})"
        if f == "SUM2": f = f"={col}{CF['Cash generated from operations']}+SUM({col}{rr-4}:{col}{rr-1})"
        if f == "TOT": f = f"={col}{CF['Net cash from operating activities']}+SUM({col}{rr-4}:{col}{rr-1})"
        ws[f"{col}{rr}"] = f; ws[f"{col}{rr}"].number_format = NUM
    ws.cell(row=rr, column=4, value=f"=C{rr}-B{rr}").number_format = NUM
    if lab in ("Cash generated from operations", "Net cash from operating activities", "Net effect of these items on cash"):
        for j in range(1, 5):
            ws.cell(row=rr, column=j).font = BOLD; ws.cell(row=rr, column=j).fill = SUB
CF_NET = f"CashFlow!$D${CF['Net effect of these items on cash']}"
CF_CGO = f"CashFlow!$D${CF['Cash generated from operations']}"

# ---------- Covenant ----------
ws = wb.create_sheet("Covenant")
title(ws, "Term loan covenant: EBITDA ≥ multiple × finance costs", "Which column applies depends on the loan agreement's definition (see manual).")
header(ws, 4, ["Measure", "Current basis", "IFRS 18 basis"], [40, 16, 16])
cov = [
    ("EBITDA", f"={NAMES['oldop']}+{NAMES['dep']}+{NAMES['amort']}", f"={OPBDA}", NUM),
    ("Finance costs", f"={fin}", f"={fin}", NUM),
    ("Required multiple", f"={NAMES['mult']}", f"={NAMES['mult']}", RATIO),
    ("Minimum EBITDA", "=B6*B7", "=C6*C7", NUM),
    ("Cover", "=B5/B6", "=C5/C6", RATIO),
    ("Headroom", "=B5-B8", "=C5-C8", NUM),
    ("Fall in EBITDA before breach", "=B10/B5", "=C10/C5", PCT),
    ("Finance costs that would cause breach", "=B5/B7", "=C5/C7", NUM),
    ("Status", '=IF(B9>=B7,"Compliant","BREACH")', '=IF(C9>=C7,"Compliant","BREACH")', None),
]
for k, (lab, a, b, fmt) in enumerate(cov):
    rr = 5 + k
    ws.cell(row=rr, column=1, value=lab)
    for col, f in (("B", a), ("C", b)):
        ws[f"{col}{rr}"] = f
        if fmt: ws[f"{col}{rr}"].number_format = fmt
ws.conditional_formatting.add("B13:C13", CellIsRule(operator="equal", formula=['"BREACH"'], fill=PatternFill("solid", fgColor="F8CBAD")))

# ---------- Checks ----------
ws = wb.create_sheet("Checks")
title(ws, "Checks – all must show OK", "Tolerance 0.5 (Rs million).")
header(ws, 4, ["Check", "Difference", "Result"], [70, 14, 10])
checks = [
    ("Profit before tax unchanged by IFRS 18 (restated vs reported)", f"={RP('Profit before taxation')}-{NAMES['oldpbt']}"),
    ("C3 reconciliation: every IAS 1 line fully allocated", f"={C3_DIFF}"),
    ("Old 'operating profit' = new operating profit + investing items moved", f"={C3_OP[1]}+{C3_OP[2]}-{C3_OP[0]}"),
    ("EBITDA rebuilt from IFRS 18 figures equals EBITDA reported to investors", f"={OLD_EBITDA}-{NAMES['oldebitda']}"),
    ("Note 83 splits agree to given totals", f"={N83_DIFF}"),
    ("Cash generated from operations unchanged", f"={CF_CGO}"),
    ("Cash flow reclassification has no effect on total cash", f"={CF_NET}"),
    ("Gross profit + other operating lines = operating profit", f"=Restated_PL!C{PL['Gross profit']}+SUM(Restated_PL!C{PL['Distribution costs']}:C{PL['Exchange loss on supplier payables']})-{RP('Operating profit')}"),
]
for k, (lab, f) in enumerate(checks):
    rr = 5 + k
    ws.cell(row=rr, column=1, value=lab)
    ws.cell(row=rr, column=2, value=f).number_format = '#,##0.0;(#,##0.0);0.0'
    ws.cell(row=rr, column=3, value=f'=IF(ABS(B{rr})<0.5,"OK","CHECK")')
ws.conditional_formatting.add(f"C5:C{4+len(checks)}", CellIsRule(operator="equal", formula=['"CHECK"'], fill=PatternFill("solid", fgColor="F8CBAD")))
ws.conditional_formatting.add(f"C5:C{4+len(checks)}", CellIsRule(operator="equal", formula=['"OK"'], fill=PatternFill("solid", fgColor="C6EFCE")))

for s in wb.worksheets:
    s.sheet_view.showGridLines = False
wb.save(OUT)
print("saved", OUT)
