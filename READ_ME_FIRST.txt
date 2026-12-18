PORTFOLIO SITE: COMPLETE, FINAL VERSION (v3). Replaces every earlier pack.

OPTION A (recommended): CLEAN RESET. Gets rid of every stray file from earlier uploads.
 1. GitHub > your repo louiseerinwyler.github.io > Settings > scroll to the very bottom >
    "Delete this repository" > follow the prompts. (The Albert repo is separate and is not affected.)
 2. Click + (top right) > New repository. Name it exactly: louiseerinwyler.github.io
    Choose Public. Do NOT tick "Add a README". Click Create repository.
 3. On the next page click "uploading an existing file".
 4. Unzip this pack, open the "site_files" folder, press Ctrl+A, and drag EVERYTHING inside it
    into the GitHub box in one go. (Drag the contents, not the site_files folder.)
 5. Check the list shows paths like _includes/skills-matrix.html, _layouts/default.html,
    assets/photo-01.jpg, projects/trade-confirm-qa.md, and NONE that start with site_files/.
 6. Click Commit changes.
 7. Settings > Pages > Build and deployment > Source: "Deploy from a branch", Branch: main, Folder: / (root) > Save.
 8. Wait for the green check under the Actions tab, then open https://louiseerinwyler.github.io and press Ctrl+F5.

OPTION B: FIX IN PLACE. Same upload as step 4-6 above into the existing repo
 (Add file > Upload files), then delete the stray top-level files:
 default.html, site.css, site.js, skills-matrix.html, data-quality-analysis.md, expense-report-tool.md,
 data-quality-workflow.png, expense-architecture.png, expense-flow.png, finlay-social.png, preview.png.
