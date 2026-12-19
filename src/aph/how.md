---
title: How the data was collected
description: How five months of group-chat poker became a ledger, and why the numbers can be trusted.
---

Five months of poker at the Broadway house, and all the records lived in one place: the
group chat. Buy-ins, cash-outs, screenshots of results sheets and e-transfers were all mixed
in with memes, "poker tn?" and hella trash talk. This is how I turned that into the numbers on
[the results page](/aph/), and why I trust them.

## The short version

1. Download the whole chat, attachments included.
2. Have an AI (Claude Opus 5.5 xhigh) read all of it and propose what happened each night.
3. Answer its questions wherever the chat didn't say.
4. Clean out everything that isn't poker.
5. Do the math, and refuse to fudge it when it doesn't add up.
6. Check it by hand, then publish only the approved numbers.

## 1. Getting the data off my phone

iMessage has no "export this chat" button. I used an open-source tool,
[imessage-exporter](https://github.com/ReagentX/imessage-exporter), which turns the Messages
database on a Mac into web pages.

The first export came out without the pictures, so I redid it with attachments switched on.
Even then, **40 attachments** were missing: the chat knew a photo had been sent, but the file
was gone. A few of those were results sheets, so I tracked down five of the important ones by
hand.

That left **2,695 messages** (July 13 to December 18), **42 files** and **22 people**.

## 2. Handing it to an AI

I worked with **Claude Opus 5.5 xhigh** in Claude Code. It read the whole export and helped me build
the tools. It had five ground rules:

- **Never invent a player, an amount or a date.**
- **If something is ambiguous, flag it and ask.**
- **Never merge two people just because their names look alike.**
- **Never edit or delete the original export.**
- **Never force a night to balance.** If it's off, record that it's off.

It found **30 game nights**, matched results sheets to them, and wrote up what it thought
happened each night, along with a list of everything it wasn't sure about.

## 3. The questions

The AI came back with **more than 35 questions** for me. For example:

- *Two results sheets for the same night disagree. Which one counts?* The second one, always.
- *Bruce shows up as a contact and as an email address. Same person?* Yes. Same with Tommy.
- *Sky and Skyler: same person?* No, and only Skyler ever played.
- *Half the cash-outs for one night were never posted. Does it count?* No. It's marked
  "incomplete" and left out of the totals.
- *On the Nov 1 sheet, two people's cash-outs are just 👍. What does that mean?* Broke even.
  Under that reading the night balances to the cent, and under any other it doesn't.

## 4. Cleaning

Most of a group chat isn't poker. **1,485 of the 2,695 messages (55%)** were filtered out.
What stayed were the 68 messages the numbers come straight from, plus about 1,140 that give
context: who's coming, what time, who's banking, lists of names.

I also dropped 19 attachments that weren't evidence: stickers, memoji, photos of people, and
one screenshot that showed someone's home address. Nothing was deleted, though. The original
export is untouched, and every filtered item is listed with the reason it was left out.

## 5. The math

> **Net = total cash-out − total buy-ins**

Poker is zero-sum, so every night should add up to exactly $0. That's a built-in error check.
Of the 23 counted nights, **17 balanced to the cent**. The other 6 were off by small amounts,
usually from a chip miscount:

> "We're missing $15"
> — Kevin, the morning after the biggest night ($925, Dec 4)

The house rule: **whoever's up the most covers it.** That's tracked as its own stat ("who ate
the shortfall") and never changes anyone's net. Over five months it came to **$39.75**. Named
players covered $39.50. The last **$0.25** is from Aug 29, and nobody recorded who ate it.
Against $10,626 put on the table, that's about a third of a percent.

## 6. Why the numbers are legit

- **Every number points to its source.** Each buy-in and cash-out links to the message or sheet
  it came from. It's marked *stated* (someone said it), *derived* (the math forces it) or
  *inferred* (a judgment call I approved).
- **I checked every sheet by hand** against what the AI proposed, and answered every open
  question myself.
- **Totals are tested.** The reviewed numbers (23 games, 17 balanced, $39.75 short, who ate
  what) are written down as checks. If the database doesn't match all of them, nothing is
  published.
- **The source is fingerprinted.** If any original file changes, the loader refuses to run.
- **Nothing is edited in place.** A correction is a new entry pointing at the old one.
- **Incomplete nights don't count.** If a night is missing results, it's listed as not counted
  instead of guessed.

## What stays private

The chat itself stays private: no screenshots, phone numbers, emails or message history. The
handful of quotes on these pages were picked by hand.

<details>
<summary>Under the hood</summary>

- Two small **Go** programs. One reads the export; the other cleans the data and builds the
  database.
- A **PostgreSQL** database. The ledger is append-only, with an audit log of every change.
- The results page is exported from the database as one Markdown file. There's no live
  server.
- No Python, no custom ML model. The AI read and proposed; I decided.

</details>
