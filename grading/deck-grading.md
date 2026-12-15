# Audit Committee deck: grading log

Visual QA was done on LibreOffice renders of every slide (PDF → PNG); `validate.py` passes on each build.

## Round 1 (grading the first build)

**Pass/fail checks**

| Check | Result | Evidence |
|---|---|---|
| 1. 12–18 slides | Pass | 17 slides |
| 2. Five required sections | Pass | Cover (1); what is changing and when (4–8); impact (9–13); decisions (14); risks and next steps (15–16) |
| 3. Figures match paper/manual | Pass | Extracted text: 1,845/1,665/1,920/1,965/2,145/5.23x/4.79x/505/325/950/1,170/1,039/1,510/1,060 all match |
| 4. Source line on every technical slide | Pass | Slides 3–16 carry a "Source:" line; 17 is the reference slide |
| 5. No overflow | **Fail** | Two-line titles on slides 8, 9, 11, 13 collide with subtitles; slide 3 lower cards overlap the source line; slide 7 footnote touches the last category box |
| 6. Speaker notes on every slide | Pass | 17 of 17 |

**Graded areas**

| Area | Score | Evidence and gaps |
|---|---|---|
| A. Accuracy and consistency | 9.4 | All numbers agree; slide 9 compresses lines (net other items 215 → 35) but notes explain the split. |
| B. Audience fit | 9.2 | Decisions framed as resolutions. Slide 4 cards are generic: they do not say what each change means for Saher. |
| C. Storyline and timing | 9.4 | Pyramid: answer on slide 3, decisions previewed on slide 2. 17 slides ≈ 70 s each for 20 minutes. |
| D. Visual design | 8.3 | Overlaps listed in check 5; slides 13 and 17 have large empty panels; slide 13 is text-only. |
| E. Sourcing | 9.4 | Short references on each technical slide; secondary B-paragraphs labelled; reference slide present. |

**Fixes for round 2:** shorten four titles to one line; resize stat cards and category rows; add a "For Saher" line to each slide 4 card; rebuild slide 13 with bullets and a three-step plan strip; shrink slide 17 panel and point to full reference lists.

## Round 2 (grading the rebuilt deck)

**Pass/fail:** all six pass. Re-rendered every changed slide: no overlaps, every title on one line, source lines clear of content.

| Area | Score | Evidence |
|---|---|---|
| A. Accuracy and consistency | 9.6 | Re-extracted text; all figures and dates (28 Feb, 31 Mar, 31 May, 30 Jun, 30 Sep 2027) match the paper and manual. |
| B. Audience fit | 9.5 | Every "what changes" card now ends with the Saher consequence; jargon (MPM, C3) explained where first used. |
| C. Storyline and timing | 9.5 | Unchanged flow; notes written for about 70 seconds per slide. |
| D. Visual design | 9.5 | Consistent title position and fonts (Cambria/Calibri), body ≥14 pt, charts native and editable, no text overflow on any render. Slide 17 still text-heavy, which is acceptable for a reference slide. |
| E. Sourcing | 9.5 | As round 1, plus a pointer to the full reference lists. |

Self-challenge: is D at 9.5 generous? Checked every render at full size for overlap, cut-off numbers and alignment; the only residual weakness is the reference slide's density, which the brief does not ask to be visual. Kept at 9.5.

All areas at or above 9.5. Deck frozen.
