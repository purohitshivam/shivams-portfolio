<!-- Paste this into Claude Code, ChatGPT Canvas or Gemini Canvas. Paste PRD.md, portfolio.json and refs/cards.md below it if the tool cannot read files. -->

You are building a personal portfolio website.
Follow PRD.md exactly. Use only the content in portfolio.json. Never invent projects, numbers,
employers or quotes. If a section has no data (for example no testimonials), leave the section out. If one item is missing (a proof link, a photo, a calendar link), leave it off the page and list it under "Still needed" at the end of your reply. Never show "TODO" on the page.
Start from the template in template/. Keep its layout and styles, but use the section list in PRD.md: remove template sections that are not in the list and delete all of the template's sample text and images.
Apply the element cards in refs/cards.md. Use the colours and fonts listed in PRD.md.
Images: use the paths in portfolio.json and assets/. Do not hotlink images from other sites.
Output: one folder that opens from index.html, plain HTML, CSS and JavaScript, no build step. Write the content into the HTML itself; do not load portfolio.json with JavaScript, because that fails when the page is opened by double-click.
Write clean, readable copy: short sentences, no buzzwords, no exclamation marks.
When done, list anything you could not do and why.
