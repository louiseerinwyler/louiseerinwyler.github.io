---
title: "Trade Confirm QA"
---

[← Back to home](/)

## Overview
After a trade is agreed with a dealer, the dealer sends a formal **confirmation** (email plus PDF). The firm has an AI-assisted system that reads these confirmations and matches them to trades already booked in its trading system.

**I did not build that matching system. I built a separate tool to test it, and I wrote extraction prompts for security types it did not yet cover.**

## The system being tested (simplified)

<div style="text-align:center"><img src="/assets/diagrams/trade-confirm-system.png" alt="Simplified flow of the confirmation matching system" width="304"></div>
<p class="figcap">Filled boxes are steps where a person acts. The red path shows a wrong match being undone and re-run.</p>

## The problem
Testing the matcher by hand meant checking one PDF at a time. That was slow, and it made it hard to compare results from one version to the next.

## What I built
A regression testing tool. A user picks a type of trade and a date range, and the tool:
1. looks up matching trades with read-only database queries,
2. finds each trade's confirmation PDF,
3. sends the PDFs to the existing matching engine in small batches,
4. shows each outcome (for example pass, fail, manual check, or "PDF not found") with a field-by-field comparison.

Features added over time: saved run history and comparison with earlier runs, reruns of selected rows, filters and archiving, comparison with production's own past results, handling for trades with two legs, and flags for suspicious results (wrong-trade matches and "hollow passes"). The tool only reads from production and never changes it. The operations team uses it.

## Architecture

<style>
.content .stack{list-style:none;margin:1.2rem 0 .9rem;padding:0;display:flex;align-items:stretch;font-family:var(--head)}
.content .stack li{margin:0;padding:0}
.stack .stack__box{flex:1 1 0;min-width:0;text-align:center;background:var(--sheet);border:2px solid var(--navy);border-radius:4px;padding:18px 10px;line-height:1.35}
.content .stack .stack__box{padding:18px 10px}
.stack__box b{display:block;font-size:21px;font-weight:700;color:var(--navy)}
.stack__box span{font-size:16px;color:var(--ink)}
.stack__link{flex:0 0 104px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:15px;font-weight:600;color:var(--muted);line-height:1.2}
.stack__link i{font-style:normal;font-size:26px;line-height:1;color:var(--navy)}
@media(max-width:600px){.content .stack{flex-direction:column}.stack__link{flex:0 0 52px;flex-direction:row;gap:8px}.stack__link i{transform:rotate(90deg)}}
</style>
<ul class="stack" aria-label="The three layers of the tool">
<li class="stack__box"><b>Frontend</b><span>React, TypeScript</span></li>
<li class="stack__link"><span>API</span><i aria-hidden="true">&#8596;&#xFE0E;</i></li>
<li class="stack__box"><b>Backend</b><span>Python</span></li>
<li class="stack__link"><span>SQL</span><i aria-hidden="true">&#8596;&#xFE0E;</i></li>
<li class="stack__box"><b>Database</b><span>Read-only</span></li>
</ul>
<p class="figcap" style="max-width:none;text-align:center">The three layers in brief. The full picture is below.</p>

<div style="text-align:center"><img src="/assets/diagrams/trade-confirm-architecture.png" alt="Architecture of the QA testing tool" style="max-width:100%"></div>
<p class="figcap">The filled box is the person using the tool. The red box is the only place the tool writes; everything else is read-only.</p>

**Flow:** the backend looks up trades, finds each PDF, sends PDFs in chunks to the engine, parses the results into field-level comparisons, and saves a run. The frontend shows progress, a results grid, and a detail panel.
**Read-only:** the database, the file share, and the engine's test endpoint. The tool writes only to its own run store.

## Extraction prompts for new security types
I was given the existing prompt file and a field-mapping file. Operations had supplied one example confirmation per security type, showing how fields in the PDF map to the database fields. To cover security types not yet handled, I used an AI assistant to analyze the style and syntax of the existing prompts and to note field differences in the new PDFs. I then generated and tested new prompts, tuned them where needed, and asked operations questions wherever I had a gap in financial knowledge.

When a match failed, I checked the logs to see how the information had been extracted and where it went wrong. That showed whether the cause was the extraction prompt or the matching step. I used an AI assistant to help read the API logs.

## My role on the QA tool
- I directed the build using Claude as an AI coding assistant, which wrote the code: about 5,000 lines still in the tool (Python backend, React and TypeScript frontend, SQL), over about 23 commits in roughly a month.
- I directed and tested the backend (data lookups, PDF matching, results parsing, batch runner) and most of the web interface, plus two helper scripts: one that checks the database lookup and one that runs the full pipeline on a few PDFs.
- My mentor reviewed the code, wrote the project plan, and wrote the unit tests. Several design decisions below were made with my mentor's direction, and I note where.

## Design decisions
1. **Account code comes straight from the database's account field**, instead of a separate name-matching lookup file. The tool then matches what users already see. The downside is that any error in that field is inherited. *(Done at my mentor's direction.)*
2. **PDFs are matched on trade ID plus trade date**, with the account code breaking ties. Matching on ID alone finds more files but can pair a trade with a stale confirm, because references repeat across years. "No PDF found" is its own outcome, not a failure.
3. **I parse the engine's table output** instead of waiting for structured output. The plan assumed JSON, but the API returned a text table. The downside is fragility if the format changes, so I support several formats.
4. **A "hollow pass" check.** A pass counts as hollow if at most one field, or under a third of the listed fields, was actually compared. The alternative was trusting the engine's pass. The cutoff is a rule of thumb and would need validating.
5. **Small batches with limited concurrency.** A failed batch only fails its own PDFs. The trade-off is speed versus load and cost on the engine.

## Hardest problems
- **Large batches crashed or timed out.** Requests with about eight or more PDFs failed as a whole. I split runs into small batches, ran a few at once, isolated failures, and polled for progress instead of waiting on one long request.
- **Wrong confirmation paired with a trade.** A reference can recur across years, so I added the trade-date check.
- **A one-character typo in an account code** broke PDF matching. The resolver now tolerates it unless several candidate files exist.
- **False confidence.** The engine could report a pass with a 100% score after extracting almost nothing from scanned PDFs. That led to the hollow-pass check.
- **Paying twice for the same test.** Identical PDFs were re-tested on separate runs, so the tool reuses my own earlier results.
- **Prompt or engine?** Telling an extraction problem from a matching problem meant reading logs closely, as described above.

## Testing
- **What exists:** 4 unit tests (written by my mentor) and 2 verification scripts (built with the AI assistant at my direction).
- **What isn't tested:** the batch runner, run store, history reuse, production comparison, hollow-pass logic, two-leg handling, the matching rules, and the whole frontend.

## Limitations and what I'd do next
- Add tests for the runner, run store, and hollow-pass logic.
- Replace text-table parsing with structured output.
- Validate the hollow-pass cutoff against hand-checked examples.
- Measure how often the tool's verdict agrees with a human reviewer.
- Cover a second confirmation source, since the tool currently searches one location.

## Tech
Python, SQL, React, TypeScript, Vite, HTTP APIs, unittest, Git.
