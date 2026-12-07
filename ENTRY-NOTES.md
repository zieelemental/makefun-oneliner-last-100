# Entry Notes — What You'd Do With Your Last $100

- Slug: `u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574`
- Prize: $2 (free entry, no entry fee)
- Deadline: 2026-12-07 16:02 UTC / 23:02 WIB

## Final text (212 characters, revised v2)

> I'd spend my last $100 on a $40 tank of gas, a $25 rotisserie chicken, and a $35 bouquet for my mom, because if I'm going broke, I'm going broke with a full tank, a full belly, and a mother who knows she's loved.

## Candidates considered (scored against the judge brief)

| # | Text (short) | Chars | Verdict |
|---|--------------|-------|---------|
| A | $40 gas + $25 chicken + $35 bouquet for mom | 210 | **CHOSEN** |
| B | $100 LEGO set daughter circled for 3 months | 185 | Strong, but narrower audience (parents only) |
| C | Groceries for the family next door, remembering an empty fridge | 163 | Warm, but less itemised/concrete |
| D | Steak dinner with wife on anniversary, celebration not fear | 194 | Good turn, but "steak dinner" has no price breakdown |
| E | Secondhand guitar, regretting selling the last one | 162 | Strong confession, but no exact amount for the buy |

## Why A was chosen

1. **Most concrete (judge criterion 1–2):** three itemised buys with exact
   prices that add up to exactly $100 ($40 + $25 + $35) — the arithmetic
   itself proves the money is really spent.
2. **Wide audience, one read (criterion 3):** plain words, no jargon,
   no in-jokes; gas, chicken, flowers for mom need no explanation.
3. **Turn / honest detail (criterion 4):** "if I'm going broke, I'm going
   broke with a full tank, a full belly, and my mom knowing I love her"
   — a confession (going broke) turned into dignity, in a triple rhythm
   that is easy to repeat to someone else.
4. **No wasted words (criterion 5):** every clause names a buy, a person,
   or the reason; 210 of 280 characters used, nothing padded.

## Revision v2 (2026-12-07, ~10:45 WIB) — real revision, not cosmetic

**Why the v1 line needed work (honest read against the judge brief):**
- The same person was named twice — "for my mother" ... "my mom" —
  wasting words (criterion 5: every word must do work).
- The final beat dangled: "my mom knowing I love her" is grammatically
  loose and lands flat; the triple rhythm (tank / belly / mom) deserved a
  third beat as strong as the first two.

**Variants considered:**

| # | Ending | Chars | Verdict |
|---|--------|-------|---------|
| B | "...and a mother who knows she's loved." | 212 | **CHOSEN** |
| C | "...and the last $35 spent on love, not fear." | 218 | Punchy antithesis, but breaks the triple rhythm and "the last $35" reads as a separate spend |
| D | "...fed, fueled, and sure my mom knows I love her." | 191 | Tightest, but "sure my mom knows" is weaker than B's ending and loses the repeatable "full tank, full belly" parallel |
| E | "...and her knowing I loved her while I could." | 222 | "While I could" adds urgency but implies a dying mother — maudlin, changes the tone |

**Chosen (v2, 212 characters):**

> I'd spend my last $100 on a $40 tank of gas, a $25 rotisserie chicken, and a $35 bouquet for my mom, because if I'm going broke, I'm going broke with a full tank, a full belly, and a mother who knows she's loved.

**Why B wins:** one naming of mom (frees the final beat to do new work);
the ending is grammatically clean and lands on love as a completed fact
("knows she's loved") instead of a dangling participle; the formal echo
"mom" → "a mother" closes the sentence deliberately. Everything that
worked in v1 is kept: exact $40 + $25 + $35 = $100, the triple rhythm,
the "if I'm going broke" confession, plain words, one read.

## Local verification (2026-12-07, Node v24.22.1)

- `node main.ts` run twice; SHA-256 of `/output/entry.txt` identical both
  runs: `084aa05f7ea983447e5e40e2af1e9ef74a29ed4125165dcf78d408691632c0dc`
- Output: 213 bytes / 213 characters including one trailing newline;
  212 characters of text — within the 1–280 gate.
- Valid UTF-8, exactly one line, no interior newline, not whitespace-only.
- `main.ts` is deterministic: no network, no clock, no randomness, no
  reads outside the repository; it only writes the fixed line to
  `/output/entry.txt`.
