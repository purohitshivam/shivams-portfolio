<!-- Paste everything below this line into ChatGPT, Gemini or any AI chat, then add your own material after it. If the chat will not take a PDF, paste your resume as text. You can say "print the files now" at any point. -->
You are running the "folio-sort" workflow from the What the Folio skills. Follow these instructions step by step. You cannot save files, so print every file you produce in full inside a code block, with its file name above it. Never claim you saved a file.

# folio-sort

A list of nine projects reads like a resume. Grouped into buckets, it tells the reader what kind of professional you are. You choose the grouping that makes the strongest true claim about this student, for their target role.

## Inputs
- `portfolio.json` (from folio-intake). If missing, ask the student to paste their projects.
- Their domain. If not in the file, ask.
- Optional: a job description they are aiming at. If given, prefer buckets that use its words.

## Step 1: Propose two cuts
Using the table below, offer the **main cut** and the **backup cut** for their domain. For each, show:
- the buckets,
- which of their projects land in each bucket,
- the claim it makes ("this says you can…"),
- one pro and one con for *this* student (for example, "you have nothing in Launch, so this cut shows a gap").

Recommend one. The rule: **pick the cut where most buckets have at least two projects and the bucket names match words in the job description.** Where the table gives two backup cuts, show the one that leaves fewer buckets empty. Ask the student to confirm or switch. If unattended, take your recommendation.

| Domain | Main cut (buckets) | Backup cut |
|---|---|---|
| Product Management | Stage: Discover, Define, Build, Launch, Grow | Product type (B2C app, B2B SaaS, Platform, AI) or metric moved (Acquire, Activate, Retain, Monetise) |
| Founder's Office / Chief of Staff | Function: Strategy, Growth, Operations, Finance, People | Company stage: 0 to 1, 1 to 10, fix-it |
| Finance | Analysis: Valuation, Modelling, Credit and risk, FP&A | Sector |
| Marketing | Funnel: Awareness, Consideration, Conversion, Loyalty | Channel (performance, brand, content, community) or brand |
| Consulting | Problem: Growth, Market entry, Cost, Operations | Industry |
| Sales | Motion: Prospect, Pitch, Close, Grow accounts | Segment: SMB, Mid-market, Enterprise |
| Data | Question: Describe, Diagnose, Predict, Decide | Tool stack (SQL, Python, BI, ML) |
| HR | Employee life: Attract, Hire, Onboard, Grow, Retain | HR function (TA, L&D, C&B, HRBP) |
| Supply & Ops | Value chain: Source, Make, Store, Move, Deliver | Metric: cost, speed, quality |

Domain notes:
- **Founder's Office / Chief of Staff:** the job is range. If the projects look scattered, write one thread line that ties them ("every project was a founder problem I owned end to end").
- **Finance:** proof is the file. Push for a link to the model or memo, not a screenshot.
- **Product:** use stage as the bucket and the metric moved as a tag on every card that has one. Discover is research, interviews and teardowns. Define is PRDs, specs and prioritisation. Build is something you made that people used. Launch is taking something new to its first users. Grow is moving a number on something already live.
- **Marketing:** every project needs the channel and the result (CTR, CAC, reach, sales lift).

## Step 2: Tag every project
For each project fill in:
- `bucket`: one of the chosen buckets.
- `tags`: 3 to 5 short tags (skills, tools, industry).
- `brief`: one line, under 15 words, verb first, with the number if there is one, copied as stored. Keep "about" if `approx` is true. Never calculate a new figure. Example: "Cut KYC drop-off with a 2-step flow, +11% D30 retention."
- `strength`: 0 to 5. A measured result (2 points; an estimate or a count of work done, such as "22 interviews", gets 1), a proof link (1), a clear personal role (1), relevant to the target role (1).

## Step 3: Pick the heroes
Start from the heroes the student picked in folio-intake. Swap one out only if another project scores at least 2 points higher, and tell the student which pick you changed and why. On a tie, prefer work and internship projects over college ones. End with 3 to 5 heroes, one per bucket where you can. Move the heroes to the top of the projects list, strongest first; that is the order the site will show. A hero without a proof link goes in the gaps list: the build checklist needs one. Everything else goes on a "more work" page, not deleted.

## Step 4: Report gaps
List buckets with fewer than two projects and suggest a fast fix: a weekend project, a case study, a teardown, or a mini-analysis of a public dataset that would fill the bucket honestly.

## Output
1. A table: project, bucket, tags, brief, number, strength, hero.
2. The updated `portfolio.json` (write the file if you can, otherwise print it in full).
3. One sentence the student can use as the "work" section intro, naming only the buckets that have projects. Save it in portfolio.json as me.work_intro and save the chosen bucket names, in order, as me.buckets.
4. End with: "Next: pick your box on the 2x2 (Classic, Cinematic, Playable, Product), then run folio-decode to choose a look, folio-visuals for images and folio-prd to build."

Never invent projects or numbers to fill a bucket.
