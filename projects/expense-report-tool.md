---
title: "Expense Report Tool"
---

[← Back to home](/)

## Overview
Every month, front-office staff built each employee's expense report by hand in Excel, from the company card statement and a pile of receipts. I directed an AI-assisted build of a web tool that automates most of that work while keeping people in charge: employees review and sign their reports, accounting reviews them, and an approver signs off.

**Status:** in internal testing on a development copy, behind company sign-in, with the accounting team testing it on real receipts. It is not in production, my latest changes are awaiting code review, and no formal pilot has been completed yet.

## What it does

<div style="text-align:center"><img src="/assets/diagrams/expense-flow.png" alt="How the expense report tool works, from card statement to approved report" width="500"></div>
<p class="figcap">Filled boxes are steps where a person acts.</p>

- Imports the card statement and produces monthly summaries, with reports labelled by the statement's closing dates.
- Reads receipts with OpenAI's GPT Luna model, from uploads or a monitored shared mailbox (attachments, email text, or forwarded emails). Anything it isn't sure of is left blank, never guessed.
- Matches receipts to card charges, groups them by charge, detects duplicates, combines multi-page receipts (automatically for extra photos in the same email), and splits files that hold several receipts. Ambiguous matches are left to a person, except a same-day tie.
- Suggests accounting codes from merchant rules kept in a config file, and reuses codes that accounting corrects.
- Checks company policy before signing: business purpose and attendees required, written confirmation for charges without a receipt, a "personal charge" option, and flags for daily and per-person meal limits and nightly hotel limits, which show as resolved once accounting adjusts them.
- Runs a sign-off workflow: employee signature, accounting review, then approval, with "send back to the employee" questions and reimbursement tracking for people without a company card.
- Includes a chat that answers questions about a person's own expenses, and can only suggest changes that a person must save.
- Fills the company's Excel template and offers it as a download, plus a coding summary for accounting.

## Architecture

<div style="text-align:center"><img src="/assets/diagrams/expense-architecture.png" alt="Architecture of the expense report tool" style="max-width:100%"></div>
<p class="figcap">Filled boxes are the people who use the tool.</p>

Company sign-in controls access, and the server (not just the menus) limits regular users to their own data. The mailbox is read-only.

## My role
- I directed an AI-assisted build. I turned requirements from accounting and company policy, and the tech lead's code-review feedback, into changes, then tested each change and deployed it to the development server.
- About 56 commits over eight days of work (9 to 18 December): 53 are under my name, and 51 of those carry an AI co-author line. I describe my role as directing, reviewing, and testing, not hand-writing the code.
- The tech lead provided the initial structure, the implementation plan, and the hosting setup, and reviewed my work.

## Design decisions
These came from a mix of accounting's requirements, review feedback, and choices made during the build.
1. **Nothing is confirmed automatically, and blanks stay blank.** Auto-accepting clear reads would save clicks but risks silent errors. A bulk "confirm the easy ones" button still needs a person's click.
2. **The reader's first answer is stored untouched**, next to the person's correction, so accuracy can be measured later.
3. **The Excel template is only copied, never edited.** This keeps the company's own form intact but ties the tool to its layout.
4. **Foreign-currency receipts are never matched by amount.** The likely charge is pre-selected for a person to confirm, and the actual charge's own rate is used for splits and limits, so no exchange rate is assumed.
5. **Signatures are tied to a fingerprint of the report.** Any change makes them out of date and requires signing again, so nobody approves something different from what was signed.
6. **Policy limits flag but do not block**, and accounting can adjust an amount while the original is kept. Only missing details block signing.
7. **Accounting rules live in a config file with a visible reason**, ambiguous merchants are flagged "check", and learned codes are flagged for review.

## Hardest problems
- **A charge that pays for someone else.** A card charge always stays on the cardholder's report. The cardholder can name the real traveller in an optional free-text field. That name appears on the report and the export, and it becomes part of what is signed, so adding it later requires signing again. The limits: the name is free text, and one charge cannot carry a different traveller for each part.
- **Receipts whose parts didn't add up**, such as an itemized list missing the tax. The total now wins, and the difference is added as its own part.
- **Policy checks on the wrong day.** Hotel meals were dated by checkout day, which defeated the daily meal limit, so each part now carries its own date.
- **Two mailbox checks running at once** read the same email. Only one check can run at a time now.
- **Everyone signed out on every restart**, because the session key was created fresh each time.
- **Multi-page receipts and multi-receipt files**, which had to be combined or split without scrambling their order.
- **Sign-in edge cases**, such as accounts that sign in under an alternate company domain being "not found".

## Testing
- About 480 test functions across 48 test files, using invented data only, with stand-ins for the AI reader, email, and sign-in. They cover routes and permissions, matching, splitting, policy checks, signing, approvals, and reminders.
- **Not tested automatically:** the real AI model (spot-checked by hand on a few real files), the pages running in a browser, real email sending, and the real sign-in provider.

## Feedback
I presented the existing screens and how the tool works, and got feedback on efficiency and on fitting it to the team's workflow. Changes after review feedback included simpler screens for regular users, admin access limited to an explicit list, per-person receipt views, and clearer navigation in the review page.

## Limitations
- Receipt-reading accuracy has only been measured on a small sample, mostly clearer receipts.
- Coding accuracy has not been re-measured since the tool started learning from corrections.
- Not in production. A pilot month alongside the manual process, browser tests, and proper production hosting are still to do.
- Automatic reminder emails are built but switched off, and scheduled monthly report generation is not built.
- It currently runs under a temporary account, so it needs a proper service account before it can keep running.

## Tech
Python, FastAPI, SQLite, pytest, openpyxl, OpenAI GPT Luna (via API), company single sign-in, email intake, YAML configuration, Git.
