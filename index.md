---
title: "Louise Wyler"
---
<section class="hero" id="top"><div class="wrap">
<h1>Louise Wyler</h1>
<p class="hero__meta">Information Systems | University of Florida | Class of 2027</p>
<p class="hero__lede">I am an Information Systems student with experience building and evaluating AI-assisted tools. In 2026 I worked as a technology intern at a multistrategy investment firm, on a testing platform for a trade confirmation system, an expense reporting tool, and a data quality analysis.</p>
<p class="hero__open">I am looking for full-time roles in AI workflow automation, agent development, and AI and technical consulting, beginning after I graduate in spring 2027.</p>
<p class="hero__btns"><a href="mailto:louiseerinwyler@gmail.com">Email</a><a href="https://www.linkedin.com/in/louisewyler">LinkedIn</a></p>
</div></section>
<section class="sec" id="work"><div class="wrap">
<div class="sec__head"><h2>Work</h2>
<p class="sec__intro">Three projects from my internship at a multistrategy investment fund, and one I built on my own. Open a row to step through how it works.</p></div>
<div class="sec__body">
<div class="ledger">
<div class="lrow" data-key="qa">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-qa" id="h-qa">
<span class="lrow__name">Trade Confirm QA</span><span class="lrow__what">A batch testing tool for an AI-assisted system that matches dealer trade confirmations to booked trades. I also wrote extraction prompts for new security types.</span><span class="lrow__stat">Used by operations</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-qa" role="region" aria-labelledby="h-qa"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Choose trades</button><div class="step__body"><p data-what>Pick a trade type and a date range. The tool finds matching trades with read-only database queries.</p><p data-safe>It can only read, so it cannot change anything in production.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Find the PDFs</button><div class="step__body"><p data-what>Each trade's confirmation PDF is found by trade ID and date, with the account code breaking ties.</p><p data-safe>A missing PDF is its own result, not a failure.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Run the matcher</button><div class="step__body"><p data-what>The PDFs go to the matching engine in small batches, a few at a time.</p><p data-safe>A failed batch only fails its own PDFs.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Compare fields</button><div class="step__body"><p data-what>Results come back field by field: pass, fail, manual check, or PDF not found.</p><p data-safe>Earlier runs are saved, so versions can be compared.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Flag suspicious passes</button><div class="step__body"><p data-what>A pass that compared almost nothing is marked as a hollow pass, and wrong-trade matches are flagged.</p><p data-safe>The cutoff is a rule of thumb that still needs validating.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div>
<p class="detail__links"><a href="/projects/trade-confirm-qa.html">Read the full project</a></p><p class="detail__tags">Python, React, TypeScript, SQL</p></div>
</div></div></div></div>
<div class="lrow" data-key="expense">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-expense" id="h-expense">
<span class="lrow__name">Expense Report Tool</span><span class="lrow__what">An AI-assisted web tool that turns card statements and receipts into expense reports, with review and approval steps. I directed the build.</span><span class="lrow__stat">In internal testing</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-expense" role="region" aria-labelledby="h-expense"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Read</button><div class="step__body"><p data-what>OpenAI's GPT Luna model reads each receipt image or PDF and returns structured fields: merchant, date, total, tax, card digits, and type.</p><p data-safe>Fields it is not sure about stay blank, never guessed. A person confirms every receipt.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Match</button><div class="step__body"><p data-what>Each receipt is matched to a card charge: same person, same amount, close date.</p><p data-safe>Ties are never guessed, foreign currency is never converted, and duplicates are flagged.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Code and check</button><div class="step__body"><p data-what>Accounting codes are suggested from rules anyone can read, and company policy is checked before signing.</p><p data-safe>Missing purpose, attendees, or receipt confirmation blocks signing. Limits flag, but do not block.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Sign off</button><div class="step__body"><p data-what>The employee signs, accounting reviews, and an approver signs off. The company's Excel template is filled for each person.</p><p data-safe>Signatures are tied to the report, so any edit means signing again.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div>
<p class="detail__links"><a href="/projects/expense-report-tool.html">Read the full project</a></p><p class="detail__tags">Python, FastAPI, SQLite, OpenAI GPT Luna</p></div>
</div></div></div></div>
<div class="lrow" data-key="dq">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-dq" id="h-dq">
<span class="lrow__name">Data Quality Analysis</span><span class="lrow__what">Are an outlier detector's flags in interest rate volatility data really errors? The project page has an interactive example.</span><span class="lrow__stat">Offline analysis</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-dq" role="region" aria-labelledby="h-dq"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Check</button><div class="step__body"><p data-what>Flags are checked against the raw time series, then the underlying quotes, starting with the biggest clusters.</p><p data-safe>I worked from samples, so I describe results as samples, not totals.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Label</button><div class="step__body"><p data-what>Samples are labelled false positive, real market move, real outlier, or unsure. Some samples were drawn blind.</p><p data-safe>The labels are few and also helped tune settings, so they overstate performance.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Score</button><div class="step__body"><p data-what>Each flag is scored on size (a z-score against recent typical moves), whether it comes back, and whether other sources moved too.</p><p data-safe>One signal alone misleads, which is why there are three.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Classify</button><div class="step__body"><p data-what>Flags become likely error, unsure, data problem, or not an outlier.</p><p data-safe>Known errors must never be classed as harmless. The build stops if one is.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div>
<p class="detail__links"><a href="/projects/data-quality-analysis.html">Read the full project</a> <a href="/projects/data-quality-analysis.html#try-the-example">Try the interactive example</a></p><p class="detail__tags">Python, pandas, read-only SQL, AI assistants</p></div>
</div></div></div></div>
<div class="lrow" data-key="albert">
<button class="lrow__head" type="button" aria-expanded="false" aria-controls="p-albert" id="h-albert">
<span class="lrow__name">Albert</span><span class="lrow__what">A demo AI academic advisor for University of Florida students. I built it on my own time, separate from my internship. It uses Claude tool calling to read a sample degree audit and draft a plan.</span><span class="lrow__stat">Personal project, live demo</span><span class="lrow__chev" aria-hidden="true"></span>
</button>
<div class="lrow__panel" id="p-albert" role="region" aria-labelledby="h-albert"><div class="lrow__in"><div class="lrow__body">
<ol class="steps">
<li><button class="step" type="button" aria-selected="false">Ask</button><div class="step__body"><p data-what>A student picks a suggested question or types one about requirements, courses, or graduation.</p><p data-safe>Demo mode works without a key. Live mode uses the visitor's own key.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Choose a tool</button><div class="step__body"><p data-what>Claude decides which of four tools to call: requirement check, course search, schedule plan, or program fit.</p><p data-safe>A system prompt tells it to use the tools before answering.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Run it</button><div class="step__body"><p data-what>Each tool is a JavaScript function over structured sample data, so the rules are not left to memory.</p><p data-safe>Sample data only, not official UF data.</p></div></li>
<li><button class="step" type="button" aria-selected="false">Answer with a note</button><div class="step__body"><p data-what>Every answer ends with an advisor note listing what a human advisor must still confirm.</p><p data-safe>It is a first pass, not a replacement for an advisor.</p></div></li>
</ol>
<div class="lrow__side"><div class="detail" aria-live="polite"></div><video class="demo" style="display:block;width:100%;max-width:520px;height:auto;margin-top:14px;border:1px solid #c6d1c8;border-radius:4px;background:#fff" controls muted playsinline preload="metadata" poster="/assets/albert-demo-poster.jpg" aria-label="A 25-second screen recording of Albert answering a question in demo mode"><source src="/assets/albert-demo.mp4" type="video/mp4"></video><p class="figcap" style="text-align:left;margin:.4rem 0 0">Screen recording of demo mode, 25 seconds.</p>
<p class="detail__links"><a href="https://louiseerinwyler.github.io/albert-ai-advisor/">Try the demo</a></p><p class="detail__tags">HTML, CSS, JavaScript, the Claude API</p></div>
</div></div></div></div>
</div>
</div>
</div></section>
<section class="sec" id="mentor"><div class="wrap">
<div class="sec__head"><h2>From my mentor</h2></div>
<div class="sec__body">
<figure class="pull" style="max-width:64ch;margin:0;border-left:5px solid #1f3a5f;padding:2px 0 2px 26px">
<blockquote style="margin:0;font-style:italic;font-size:1.5rem;line-height:1.45;color:#17212b"><p>&ldquo;Louise rapidly identifies the essential elements of a problem and translates them into robust, working software. She raises questions whenever a requirement is ambiguous rather than proceeding on assumption, which on several occasions prevented avoidable errors, and she incorporates review feedback promptly and thoughtfully.&rdquo;</p></blockquote>
<figcaption style="font-family:Archivo,Arial,sans-serif;font-size:16px;color:#55616c;margin-top:14px">&mdash; <b style="color:#1f3a5f">Yanbin Lin</b>, AI Researcher and technical mentor. <a href="https://www.linkedin.com/in/louisewyler">Read the full recommendation on LinkedIn</a></figcaption>
</figure>
</div>
</div></section>
<section class="sec" id="skills"><div class="wrap">
<div class="sec__head"><h2>Skills</h2>
<p class="sec__intro">Each dot marks a project where I used the skill.</p></div>
<div class="sec__body">
{% include skills-matrix.html %}
</div>
</div></section>
<section class="sec" id="approach"><div class="wrap">
<div class="sec__head"><h2>How I check AI output</h2>
<p class="sec__intro">Six rules from the projects above, each with the example that taught me.</p></div>
<div class="sec__body">
<ul class="rules">
<li><a href="/approach.html#let-it-say-i-dont-know">Let it say &ldquo;I don&rsquo;t know&rdquo;</a><span>A blank is a visible problem. A guess is an invisible one.</span></li>
<li><a href="/approach.html#keep-the-first-answer">Keep the first answer</a><span>Every correction becomes a measurement.</span></li>
<li><a href="/approach.html#never-confirm-automatically">Never confirm automatically</a><span>A person confirms, and an edit voids the signature.</span></li>
<li><a href="/approach.html#look-for-passes-that-proved-nothing">Look for passes that proved nothing</a><span>A &ldquo;hollow pass&rdquo; compared almost nothing.</span></li>
<li><a href="/approach.html#ask-whether-other-sources-agree">Ask whether other sources agree</a><span>Real moves show up elsewhere. Errors usually don&rsquo;t.</span></li>
<li><a href="/approach.html#say-what-you-measured-and-what-you-didnt">Say what you measured, and what you didn&rsquo;t</a><span>A smaller claim I can defend.</span></li>
</ul>
<p class="rules__more"><a href="/approach.html">Read the six rules</a></p>
</div>
</div></section>
<section class="sec" id="timeline"><div class="wrap">
<div class="sec__head"><h2>Timeline</h2></div>
<div class="sec__body">
<ul class="tl">
<li><b>July to August 2026</b><p>Technology intern. Built the Trade Confirm QA tool and wrote extraction prompts for new security types.</p></li>
<li><b>December 2026</b><p>Two-week extension. Directed the Expense Report Tool build and the Data Quality Analysis.</p></li>
<li><b>Spring 2027</b><p>Final semester at the University of Florida, and the start of my full-time job search.</p></li>
</ul>
</div>
</div></section>
<section class="sec" id="about"><div class="wrap">
<div class="sec__head"><h2>About</h2></div>
<div class="sec__body">
<p>I started this internship with no experience in VS Code, GitHub, SQL, or Postman, and I now use all of them regularly. I use Claude and Claude Code, and my job is to plan the work, direct the assistant, review what it produces, and test it.</p>
<p><a href="/about.html">More about me</a></p>
</div>
</div></section>
<section class="sec" id="contact"><div class="wrap">
<div class="sec__head"><h2>Contact</h2></div>
<div class="sec__body">
<p>I'm in my final semester at the University of Florida (spring 2027) and starting my full-time job search. I'm looking for roles in AI workflow automation, agent development, and AI and technical consulting. Email or LinkedIn is the best way to reach me.</p>
<p class="contact"><a href="https://www.linkedin.com/in/louisewyler">LinkedIn</a><a href="https://github.com/louiseerinwyler">GitHub</a><a href="mailto:louiseerinwyler@gmail.com">Email</a></p>
</div>
</div></section>
