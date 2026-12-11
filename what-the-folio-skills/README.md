# What the Folio: portfolio skills

Nine skills that take you from a pile of raw material to a portfolio a hiring manager actually opens. They were made for the *What the Folio* workshop and work in Claude Code, ChatGPT or Gemini.

## The flow
```
folio-intake  ->  folio-sort  ->  choose your box (Classic / Cinematic / Playable / Product)
                                        |
             IMPRESS (general)          |          APPLY (one company)
   folio-decode -> folio-visuals -> folio-prd      problem-finder -> brand-capture -> brand-fit -> folio-prd
                 (folio-game for a playable one)
```

| Skill | What it does | You get |
|---|---|---|
| `folio-intake` | Reads your resume, LinkedIn PDF, v1 link or notes (and your images from a folder, attachments or the v1 site), or interviews you from scratch | `portfolio.json` + a gaps list |
| `folio-sort` | Groups your projects the way your domain reads them (9 domains) | buckets, tags, one-line briefs, 3–5 hero projects |
| `folio-decode` | Turns "I like this site" into element cards with the right technique names | `refs/cards.md`, moodboard, download list |
| `folio-visuals` | Shot list and prompts for ChatGPT, Gemini, Higgsfield or local FLUX | prompts for covers, character sheets, product shots, a video loop |
| `folio-prd` | Stitches everything into a one-page PRD and one build prompt, then checks the build | `PRD.md`, `BUILD-PROMPT.md`, a checklist |
| `folio-game` | Picks a game that fits your job, writes the game brief, then remixes an open-source game (licence checked) or builds one in three passes | `game/BRIEF.md`, the playable site |
| `brand-capture` | Reads a company's fonts, colours, logo and voice from a flow of app screenshots or from its site | `design-system.md`, `tokens.json` |
| `brand-fit` | Maps your story into the company's product, in their voice | metaphor table, rewritten copy, PRD |
| `problem-finder` | Follows how the company makes money, marks the leaks, checks them from outside, picks one your role can fix | the leaks with evidence, the case in seven parts, a research plan, LinkedIn messages |

## Use them in Claude Code
Copy the skill folders into your skills directory, then ask for them by name:
```bash
git clone https://github.com/vidhu12/what-the-folio-skills.git
mkdir -p ~/.claude/skills && cp -R what-the-folio-skills/skills/* ~/.claude/skills/
```
Then, in an empty folder for your portfolio: `run folio-intake, here is my resume: ...`

## Use them in ChatGPT or Gemini
Open the file for the skill in `prompts/`, paste all of it into a new chat, then paste your material below it. The AI will ask you questions and print each file for you to save.

## Also in this repo
- `templates/portfolio.json`: the empty file shape.
- `templates/PRD.md`: the one-page build plan.
- `prompts/build-prompt.md`: the single build prompt.
- `prompts/outreach-dms.md`: three LinkedIn messages for primary research, plus the five questions to ask.
- `guides/`: the long-form guides (idea to portfolio, worlds and games, company portfolios).

## Rules every skill follows
- Never invent a number, project, employer or quote. Missing means ask, or mark it as an estimate.
- Plain words, no buzzwords.
- Company work is presented as an independent concept, not official company work.

Templates to start from: the Portfolio Wall (sign in with your school account; the key is shared in class).
