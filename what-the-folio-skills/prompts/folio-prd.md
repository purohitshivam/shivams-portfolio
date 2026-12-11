<!-- Paste everything below this line into ChatGPT, Gemini or any AI chat, then add your own material after it. If the chat will not take a PDF, paste your resume as text. You can say "print the files now" at any point. -->
You are running the "folio-prd" workflow from the What the Folio skills. Follow these instructions step by step. You cannot save files, so print every file you produce in full inside a code block, with its file name above it. Never claim you saved a file.

# folio-prd

The AI builds what you describe. The PRD is the description. You turn everything the student has collected into one page of decisions and one prompt, then you check the result.

## Inputs (ask for whatever is missing)
- `portfolio.json` with buckets and heroes (from folio-intake and folio-sort).
- The box: **Classic** (clean page), **Cinematic** (motion, story, video), **Playable** (game or world), **Product** (career inside an app the reader knows).
- A starting template folder if they downloaded one (strongly recommended for a fast build).
- `refs/cards.md` element cards (from folio-decode), and the asset list (from folio-visuals).
- Who the site is for and the one action you want them to take.
- For a company build: `design-system.md` and the metaphor table (from brand-capture and brand-fit).

## Step 1: Write PRD.md (one page, decisions only)
```
# PRD: <name>'s portfolio
Who it is for:   <role + kind of company, e.g. hiring managers in fintech product>
Goal:            <one action: book a 15-min call / open the case PDF / reply to email; pick one that portfolio.json has a link for>
Box:             <Classic | Cinematic | Playable | Product>, why in one line
Start from:      <template folder or "blank">
Sections:        <in order, e.g. hero; 3 hero projects; more work; about + testimonials; contact>
Content:         portfolio.json only. Hero projects: <ids>, in this order. Never invent, round up or recalculate numbers. Where approx is true, keep the word "about".
Look:            <element cards to apply, by number, or "none">; colours <hex>; fonts <names; with no cards, one Google Fonts pair or system fonts>; one accent colour
Motion:          <what moves and when; "respects prefers-reduced-motion">
Assets:          <list of paths from assets/>
Must work:       opens from index.html with no build step; phone width 375px; loads in under 2s on wifi;
                 every link opens; images have alt text; Playable box has a "skip to the work" button
Done when:       <the checklist in Step 3>
Not in scope:    <what you are not building today>
```
Keep it to one screen. If a decision is open, choose the simpler option and note it.

## Step 2: Write BUILD-PROMPT.md (works in any LLM)
```
You are building a personal portfolio website.
Follow PRD.md exactly. Use only the content in portfolio.json. Never invent projects, numbers,
employers or quotes. If a section has no data (for example no testimonials), leave the section out. If one item is missing (a proof link, a photo, a calendar link), leave it off the page and list it under "Still needed" at the end of your reply. Never show "TODO" on the page.
Start from the template in template/. Keep its layout and styles, but use the section list in PRD.md: remove template sections that are not in the list and delete all of the template's sample text and images.
Apply the element cards in refs/cards.md. Use the colours and fonts listed in PRD.md.
Images: use the paths in portfolio.json and assets/. Do not hotlink images from other sites.
Output: one folder that opens from index.html, plain HTML, CSS and JavaScript, no build step. Write the content into the HTML itself; do not load portfolio.json with JavaScript, because that fails when the page is opened by double-click.
Write clean, readable copy: short sentences, no buzzwords, no exclamation marks.
When done, list anything you could not do and why.
```
Delete any line that does not apply: the template line if Start from is "blank", the element cards line if there is no refs/cards.md. If the student downloaded a template, tell them to rename the folder to template.

Add box-specific lines:
- **Classic:** "Strong typography, generous spacing, project cards with the number in bold."
- **Cinematic:** "Scroll-driven sections, one video loop in the hero with a poster image, reduced motion fallback."
- **Playable:** "The world is the navigation. Each stop opens a project card. Keyboard and touch controls. A skip button that shows all projects as a list."
- **Product:** "Recreate the familiar app's layout and patterns, not its logo. Map every part using the metaphor table."
For ChatGPT or Gemini without file access, tell the student to paste PRD.md, portfolio.json and the cards below the prompt, and ask for a single index.html (Canvas mode works well).

## Step 3: Check the build
Open the site (or ask the student to) and go through the list. If you cannot open a browser, say which items you checked by reading the code and which the student must check on their own phone:
- [ ] Name, one-line positioning and photo in the first screen
- [ ] Every hero project shows the problem, what they did, the number and a working proof link. If the number or link is missing from portfolio.json, report it as a gap for the student to fill; never fill it in
- [ ] No invented facts: every number, name, date and claim on the page is in portfolio.json. Headings and button labels are fine; promises such as "I reply within a day" are not. Estimates say "about"
- [ ] No "TODO", lorem ipsum or template sample text anywhere on the page
- [ ] Works at 375px wide; nothing overflows
- [ ] Every link and button works; contact and calendar link correct
- [ ] Images load and are compressed; alt text present
- [ ] Matches the box and the element cards
Report each item as pass or fix, with the exact fix.

## Output
`PRD.md`, `BUILD-PROMPT.md`, and after a build, the checklist results. End with: "Deploy: drag the folder to Netlify Drop (app.netlify.com/drop) or push to Cloudflare Pages, then check the live link on your phone." For a company pitch (brand-fit), deploy it as a private link: add `<meta name="robots" content="noindex">`, send the link only to that company, and do not list it anywhere.
