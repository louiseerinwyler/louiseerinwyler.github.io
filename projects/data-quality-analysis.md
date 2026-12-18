---
title: "Data Quality Analysis"
---

[← Back to home](/)

## Overview
Interest rate volatility data can contain bad data points. A colleague had built a tool that flags suspicious points for people to review. My project, directed by two mentors, was to check whether those flags were real, and to find out whether better rules could flag **fewer points without losing real errors**.

I worked in a local copy of the tool, so the original was left untouched, and read from a development copy of the database with read-only queries. I used AI assistants throughout, to explain concepts, read the tool's code, and write queries and scripts. I directed the work, made the judgement calls, labelled data, and checked the results against the raw data.

## Try the example
These invented examples show how I tell an error from a real market move.
<div class="checker" id="checker" aria-labelledby="chk-q">
<div class="checker__q" id="chk-q" role="heading" aria-level="3">Is this flag an error?</div>
<p class="checker__hint">A detector circled the red point in a data series. Pick an example to see how I decide.</p>
<div class="tabs" role="tablist" aria-label="Example series">
<button class="tab" type="button" role="tab" aria-selected="true" data-s="steps">Quote steps</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="spike">Spike that returns</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="move">Move that stays</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="mixed">Mixed signals</button>
<button class="tab" type="button" role="tab" aria-selected="false" data-s="zeros">Run of zeros</button>
</div>
<div class="chart">
<svg viewBox="0 0 600 290" role="img" aria-label="Line chart of an example data series with one flagged point">
<line class="g" x1="36" x2="584" y1="42" y2="42"/><line class="g" x1="36" x2="584" y1="94.5" y2="94.5"/><line class="g" x1="36" x2="584" y1="147" y2="147"/><line class="g" x1="36" x2="584" y1="199.5" y2="199.5"/>
<line class="axis" x1="36" x2="584" y1="252" y2="252"/>
<text class="lg" x="36" y="276">Time</text>
<line x1="170" x2="196" y1="271" y2="271" stroke="#17212b" stroke-width="2.6"/><text class="lg" x="202" y="275">Flagged source</text>
<line x1="320" x2="346" y1="271" y2="271" stroke="#7c8a82" stroke-width="2" stroke-dasharray="6 5"/><text class="lg" x="352" y="275">Independent source</text>
<polyline class="sb" id="pb" points=""/>
<polyline class="sa" id="pa" points=""/>
<g id="flagg"><circle class="flag" id="fc" r="14" cx="300" cy="100"/><text class="flagtxt" id="ft" x="300" y="70" text-anchor="middle">flagged</text></g>
</svg>
<div class="stamp" id="stamp" aria-hidden="true"></div>
</div>
<div class="signals">
<div class="sig"><span class="sig__k">Size of the jump</span><span class="sig__v"><i id="d1"></i><span id="v1"></span></span></div>
<div class="sig"><span class="sig__k">Value comes back</span><span class="sig__v"><i id="d2"></i><span id="v2"></span></span></div>
<div class="sig"><span class="sig__k">Other sources moved</span><span class="sig__v"><i id="d3"></i><span id="v3"></span></span></div>
</div>
<p class="why" id="why" aria-live="polite"></p>
<p class="checker__foot">Invented shapes, not real data. <a href="/projects/data-quality-analysis.html">How the scoring works</a></p>
<noscript><p class="why">This example needs JavaScript. In short: a jump of one quote step is not an error, a spike that returns with no other source moving is a likely error, and a move that stays while other sources agree is a real market move.</p></noscript>
</div>

## Workflow

<div style="text-align:center"><img src="/assets/diagrams/data-quality-workflow.png" alt="Workflow for checking, labelling, and scoring flagged data points" width="238"></div>
<p class="figcap">Filled boxes are steps I did by hand. The others were built with AI assistants under my direction.</p>

## What I did
1. **Reviewed flagged outliers against the raw data**, following my mentor's direction: first the time series (spike or dip), then the underlying quotes the values are computed from.
2. **Ran a batch over a stratified sample of series** across USD, JPY, GBP, and EUR, and measured where the flags were concentrated. A small number of series held most of the flags.
3. **Triaged the two largest clusters of flags** against the raw quotes. Most were one- or two-step flickers in the quote that reverted within days. A few were real market moves, and I found no data errors in those clusters. My explanation, that a detector tuned on smooth data reads one quote step as a spike, is a hypothesis, not a confirmed cause.
4. **Compared the original rules with stricter ones** in the local copy, including a filter that drops flags that are small compared with the series' usual quote step.
5. **Labelled flags by hand** from several samples, including blind samples, using four labels: false positive, real market move, real outlier, and unsure.
6. **After mentor feedback, directed an AI assistant to build an offline scoring approach.** It measures how big a jump is compared with the series' recent typical move (a robust z-score), whether the value comes back, and whether other independent sources made the same move. It then sorts each flag into one of four classes: likely error, unsure, data problem, or not an outlier. Obvious data problems, such as placeholder values and runs of zeros, are categorized separately.
7. **Validated it** against the small hand-labelled set, a short list of known errors, and planted fake spikes, and stopped the build if a known error was labelled as harmless.
8. **Produced a before-and-after comparison** of the flag lists and charts, and handoff materials for my mentors.

## What I learned about the data
- **Not every flag is an error.** Many flags in the biggest clusters came from the quote moving in its smallest possible steps.
- **Quotes and vols are different things.** The vol values are computed from option premiums that move in discrete steps, so a premium step can move the vol by more than a basis point.
- **A real market move shows up in other sources, and an error usually doesn't.** Cross-checking against independent sources separates the two better than looking at one series alone.
- **Different problems need different detectors.** A tool built to find short spikes will not catch every kind of bad data.

## How I would measure "better" (percentages only)
1. Draw a fresh random sample of flags, mixed across currencies and maturities.
2. Have a second person label each flag real, false, or unsure before seeing the scores, and report how often the two readers agree.
3. Compare the original and new rules on: precision, the share of false flags removed, the share of real errors lost (the key risk), and the overall percentage reduction in flags.
4. Label a random sample of the flags that were removed, to see how many were real errors.

## Limitations and next steps
- The work is offline, in a local copy on a test database, and is not part of the live tool.
- The hand labels are few, and they were also used to choose the rules' settings, so results overstate performance. I claim consistency with careful human judgement, not a measured accuracy or a reduction in false positives.
- The planted test errors are artificial and tend to be easy, and sources can share feeds, so their agreement is not fully independent.
- Many flags had too little history to score.
- The stricter filter can remove real errors. I audited what it removed against other sources, and some removed flags do look like errors.
- **Next:** label a fresh random sample with a second reader, label a sample of removed flags, test on production data, and decide how to handle the "unsure" class.

## Concepts I learned
Swaps, caps, options, swaptions, and implied volatility, including normal (basis point) versus lognormal volatility, how an option premium converts into a volatility, why quotes move in discrete steps, and what a z-score measures.

## Tech
Python, pandas, plotting, read-only SQL, Excel for labelling, and AI assistants (Claude and Claude Code).
