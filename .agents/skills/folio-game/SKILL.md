---
name: folio-game
description: Builds a playable portfolio (a game or a world the visitor moves through, where each stop opens a project). Picks a game that matches the student's job, writes a one-page game brief (goal, map, controls, stops, skip button), then either remixes an open-source game or portfolio the student points at (licence checked, content and look swapped) or builds from scratch in three passes (move around, stops open project cards, polish). Use when someone wants a game or a world as their portfolio, says "make my portfolio a game", "remix this GitHub game for my portfolio", or runs folio-game.
---

# folio-game

A playable portfolio is a game or a world where moving around is the navigation and every stop opens a project. It only works when the game fits the job and the visitor can always skip straight to the work. You help pick the game, write the brief, then build it one of two ways.

## Inputs
- `portfolio.json` with buckets and hero projects (from folio-intake and folio-sort). If the file is missing, stop and ask for it; a game with no content is a demo. If buckets are empty, go on: the game uses the hero projects, not the buckets.
- The student's domain and target role.
- Optional: a link to an open-source game or portfolio they like (GitHub, itch.io, CodePen).
- Optional: element cards from folio-decode and a design system from brand-capture (for a company build).

## Step 1: Pick the game
The game is a metaphor for the job. Offer two options from the table, say why each fits, and let the student choose. If there is no answer, build the first option and say so in the brief. Keep it to one mechanic.

| Domain | Games that fit | What a stop shows |
|---|---|---|
| Supply & Ops | a delivery run across a map; a warehouse you pick orders in | each delivery or pick is a project, the number is on the receipt |
| Founder's Office / Chief of Staff | a city map you fly between; a control room with one screen per function | each district or screen is a function you worked in |
| Consulting | a quiz or case room: answer to move on; a boardroom with doors | each answer or door opens the case behind it |
| Product | an app you tap through; a feature flag board you switch on | each screen or flag is a feature you shipped |
| Marketing | a print studio, a shop front, a billboard street | each poster or window is a campaign |
| Finance | a spreadsheet or trading terminal; a ledger you balance | each tab or entry is an analysis |
| Sales | a route of client visits; a pipeline board you drag deals across | each visit or deal is an account story |
| Data | a dashboard you unlock; a detective board linking clues | each panel or clue is an analysis |
| HR | an office you walk through; an onboarding path | each desk or step is a programme you ran |

Rules: the visitor must see a project within 20 seconds of landing; a phone must work (touch or a list fallback); the game never hides the facts.

## Step 2: Write the one-page game brief
Save as `game/BRIEF.md`:
```
# Game brief: <name>'s portfolio
Goal:       what the visitor is trying to do, in one line ("deliver 5 orders" = see 5 projects)
Map:        the places, in order; which section of the portfolio each one is (home = about, stops = projects, end = contact)
Controls:   keys, click or drag, touch; what happens on a phone
Stops:      a stop is one place on the map the player can enter. One stop per hero project; non-hero projects appear only in the skip list. Home and the end are stops too.
            One line per stop: which project (id from portfolio.json), what the card shows (problem, what I did, number, link)
Skip:       a visible "skip to the work" button on every screen that shows all projects as a plain list
Look:       element cards or design system to apply; otherwise one font pair and three colours
Done when:  every hero project reachable in under a minute; works at 375px; loads in under 3 s; nothing invented
```
Keep every fact in the stops from portfolio.json. Never write a number into the brief that is not in the file.

## Step 3a: Remix an open-source game or portfolio
If the student gave a link:
1. **Check the licence first.** Open the repo and find LICENSE (or the licence line in README). MIT, Apache 2.0, BSD, CC0, Unlicense and CC-BY allow reuse with credit kept. CC-BY-SA allows it if the result carries the same licence. GPL allows reuse if the result stays open. A bought or marketplace template is not open source; do not remix it. "All rights reserved", no licence file, or a non-commercial clause: do not use it; say why and ask for another link, or switch to Step 3b. Never copy a live site that has no public source.
2. Download the code (git clone, or the zip). Run it once as is, so you know it works before you change anything.
3. Make the swap plan: list every place the original's content lives (text, images, levels, data files) and map each to portfolio.json and assets/. List every place its look lives (colours, fonts, sprites) and map each to the element cards or design system.
4. Swap content first, look second. Keep the mechanic. Remove every trace of the original's personal content (name, photos, projects, analytics keys). Keep the licence file and add a credit line ("built from <project> by <author>, <licence>") in the README and the page footer.
5. Add the skip button and the list fallback if the original has none.

## Step 3b: Build from scratch, in three passes
Each pass ends with the student opening the page and checking. Do not start the next pass until the current one works.
1. **Pass 1: move around.** The map and the controls only, including home and contact as empty stops. Placeholder boxes for the project stops. Done when: keys, click and touch all move the player; works at 375px.
2. **Pass 2: stops open project cards.** Each stop opens a card with the problem, what they did, the number and the proof link, read from portfolio.json at build time. If `number` or `proof_url` is empty, show "no number yet" or leave the link out; never fill the gap. Write the content into the HTML; do not fetch the json at run time, because that fails when the page is opened by double-click. The skip button shows all projects as a list. Done when: every hero project opens, every proof link in the file is on the page, and the student confirms each opens in an incognito window.
3. **Pass 3: polish.** Sound (off by default), a short intro, hints, the about and contact stops, reduced-motion fallback, image compression. Done when: loads in under 3 s and every sentence on the page is in portfolio.json or is a control label.
Tools: plain HTML, CSS and JavaScript first. Use a library only if the brief needs it: Phaser or Kaplay for 2D, Three.js for 3D, Rive for characters.

## Output
`game/BRIEF.md`, the built folder opening from `index.html`, and a check against the brief's "Done when" line, item by item, pass or fix. For a remix, the licence note and the credit line. End with: "Next: run folio-prd's check, then deploy with Netlify Drop and test the game on your phone."
