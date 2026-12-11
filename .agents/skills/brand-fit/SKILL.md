---
name: brand-fit
description: Re-skins a student's portfolio for one target company by mapping their portfolio.json into the company's own product metaphor (Netflix rows, a Zepto cart, a Kite watchlist), rewriting every section in the company's voice, and listing the extra visuals needed with prompts, then writing the PRD for the build. Use when someone wants their general portfolio turned company-specific, says "make my portfolio for Zepto / Netflix / Swiggy", or runs brand-fit.
---

# brand-fit

Putting their colours on your site is not a company portfolio. The reader should see **their product, with you inside it**. Every part of the company's product maps to a part of your story, and the copy sounds like them.

## Inputs
- `portfolio.json` with buckets and heroes. If it is missing, ask the student to paste their projects (one line each, with the number) and run folio-sort first.
- `brand/<company>/design-system.md` (from brand-capture). Read its confidence note first. Use only values marked as read. If the fonts, main colours or the 3 real lines are missing, stop and ask the student to finish brand-capture Method B. Never guess the company's look or wording.
- The company, the role, and the hiring manager's team if known.

## Step 1: Choose the surface
Pick the product surface the reader knows best and that has room for a career story. Offer 2 to 3 options with one line each and recommend one. Examples:
- Streaming app home (Netflix, JioHotstar): rows of titles.
- Quick-commerce home (Zepto, Blinkit): categories, product cards, cart.
- Trading app (Kite, Groww): watchlist, holdings, order window.
- Maps (Google Maps): places, routes, reviews.
- A spreadsheet or dashboard (Sheets, a BI tool) for finance and data roles.
- The company's own app or site if it is distinctive enough.

## Step 2: The metaphor table
Map every important part of their product to a part of the student's story. Every row must be **true and useful**, never forced.

| Their thing | Your thing | Why it fits |
|---|---|---|
| e.g. Category tiles | Your skill areas (your buckets) | the first thing a shopper scans |
| Product card | A project; the "price" is the impact number | a card shows value at a glance |
| Product detail page | The case study: problem, what you did, number, proof link | |
| Cart / checkout | "Book a 15-min call" | the one action |
| Delivery promise | Notice period, only if the student has given it | |
| Ratings and reviews | Real testimonials, with name and title. No star ratings or review counts | |
| Search bar | "Search my work" with the tags | |

Aim for 6 to 10 rows. Drop any row that needs explaining.

## Step 3: Rewrite the copy in their voice
For each section, write the new copy using the 3 real lines and the tone from the design system. Keep every fact from portfolio.json exactly; change only the framing. Example: "Projects" becomes "Because you are hiring a Category Manager"; a CTA becomes their button style ("Add to cart" becomes "Add to shortlist").
Rules: no fake company data, no fake reviews, ratings, delivery times, discounts or offers, no claims of working there. Where portfolio.json has no text for a slot (case-study body, proof link, notice period), list it for the student to fill; never write it. Show this line where it is seen without scrolling, and again in the footer: "An independent concept by <name>, not affiliated with <company>." This is a private pitch: share it by direct link only, add a noindex tag, and do not list it in any gallery.

## Step 4: Visual gaps
List every slot their layout has that the student's assets do not fill (cover images in their art style, icons, a banner, product-style shots of projects). For each, ask the student for a real photo or screenshot first; if there is none, write a prompt using the folio-visuals prompt slots and the company palette. If an image tool is connected, offer to run them.

## Step 5: PRD for the build
Write `PRD.md` in the folio-prd format with: Box = Product (or the box the student chose), the surface, the metaphor table, the copy, the design tokens, and "recreate the layout and patterns, not their logo as yours". Save Steps 1 to 4 as `brand-fit/<company>.md` (write the file if you can, otherwise print it in full). If unattended, take your recommended surface. Then hand over to folio-prd for the build prompt and checks, and tell it this is a private company pitch, not a public site.

## Two formats, same steps
- **Re-skin:** this skill, end to end.
- **Problem to solution pitch:** run problem-finder first, then use this skill to dress the case in their brand, with the case as the hero project.
