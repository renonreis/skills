---
name: groundwork
description: Lays the groundwork for a new project's visual identity before any screen is designed — interview, brief, metaphor, three divergent concepts on a design canvas, storyboard, throwaway prototype and a decision log. Use whenever the request is to create the look of something from scratch, or when the interface "isn't looking good", "looks generic", "I want something unique" — for a website, landing page, portfolio, app, product, the brand of a personal or client project, even if the person never says "identity". Also use to resume a groundwork already in progress (docs/groundwork/ exists). Do not use for small tweaks to an interface that already has a defined identity.
---

# groundwork

A unique interface doesn't come from asking for "a beautiful interface". It comes from well-gathered
raw material and a metaphor that becomes structure. Whoever jumps straight to drawing lands on the
average, which is "pretty and generic". This skill runs that order for any new project.

Four convictions guide everything:

1. **The value is before the screen.** Interview, brief and metaphor decide more than palette and
   font.
2. **The metaphor organizes, it doesn't decorate.** It has to say what a section, an item,
   navigation and an icon are. If it only decorates, it's costume.
3. **Every choice belongs to the user, between proposals.** You propose, recommend one and explain;
   they choose or combine ("A with B"). Do not move to the next phase without a choice.
4. **A rejection is information.** "Too 3D", "looks like site X", "too fast" become written rules.

Design the direction yourself, in this conversation, with the full context. Design skills
(impeccable, frontend-design, web-design-guidelines and the like) or subagents given a neutral brief
tend to return generic directions: use them only as a review checklist, in phase 6.

Talk to the user in their language. The project's copy follows the product's language.

## Where things live

In the project, create and maintain:

- `docs/groundwork/brief.md` — the brief (template in `references/brief.md`).
- `docs/groundwork/metaphors.md` — the proposed metaphors, the chosen one and why.
- `docs/decisions.md` — decisions and craft rules, one per line, with the why (template in
  `references/decisions.md`). If the project already has a decisions file, use that one.
- `prototypes/` — throwaway prototypes, outside the product code.

If the user prefers another language for these files and folders, follow them and keep it
consistent.

## The canvas

Phases 3 and 4 and every proposal are drawn on a canvas: one file (or folder) for the project, with
pages numbered in order: `01 · Moodboard`, `02 · Script`, `03 · Storyboard — <scene>`, and then one
page per question (`07 · Contact — Three ways`). What was rejected stays below, as "History"; don't
delete it. These rules hold whatever the tool.

Pick the canvas before phase 3:

1. Look at which design tools are connected (MCP servers). Only a tool you can **write** to counts:
   creating pages and frames, setting text and styles, taking screenshots. A read-only connection
   (one that only inspects existing files) does not.
2. If there is one or more, ask the user which to use; if they name a tool, use it.
3. If there is none, or the user prefers, use HTML (`references/canvas/html.md`). It always works.
4. Read the matching guide in `references/canvas/` before drawing. If there is no guide for the
   chosen tool, tell the user it hasn't been validated with this skill, read the tool's own
   instructions, and keep to the canvas rules above. If it fails partway, switch to HTML rather than
   leaving a phase half-drawn.

Record the choice in `docs/decisions.md`.

Validated canvases:

- **Paper** — `references/canvas/paper.md`.
- **HTML** (no design tool) — `references/canvas/html.md`.

**When starting, always read the current state.** If `docs/groundwork/`, `PRODUCT.md`, `DESIGN.md`
or a canvas file already exists, pick up where it stopped and say which phase it's in. Don't redo an
interview that was already answered.

## Phase 1 · Discovery (interview → brief)

Goal: the raw material only the user has. Draw nothing.

Ask in rounds of 2 or 3 questions, not as one big form. Reuse what they already said. Ask for real
files (résumé, documents, screenshots, existing brand, data) and read them before asking what they
already answer.

Cover:

1. **The story in one sentence.** What the product tells or does, as an arc ("from the facade to
   the foundation").
2. **Real facts and data.** Numbers, deliverables, real content. And what must **not** be invented
   or published.
3. **Who uses it, where and when.** Main screen, moment of use, what the person wants on arrival.
4. **Repertoire.** The user's (games, series, films, places, crafts, objects they love) and the
   domain's (the objects, tools and rituals of the product's field). This is where the metaphor
   comes from.
5. **Anti-references.** 2 to 4 sites or styles they don't want, each with the reason. They're as
   useful as references.
6. **Principles.** 3 to 5, in the form "X before Y" ("proof before adjectives").
7. **Constraints.** Language, accessibility, devices, stack, deadline, existing brand.
8. **Voice.** How someone close would describe the product or the person; an old text of theirs
   that sounds right.

Write `docs/groundwork/brief.md`, mark what was inferred as `[inferred]` and ask for approval.
Unconfirmed facts stay out of the brief.

## Phase 2 · Metaphor

Propose 3 to 5 metaphors drawn from the repertoire and the domain, not from the generic (no
"journey", "galaxy", "hacker terminal" just because it's a developer). For each one, a mapping:

| In the product | In the metaphor |
|---|---|
| sections | ... |
| item / project / record | ... |
| navigation and movement | ... |
| empty, loading, error states | ... |
| icon, favicon, share image | ... |

Test each one:

- Does it organize the real content, or only decorate?
- Does it produce pieces off the screen (favicon, share image, cover) effortlessly?
- Is it from their repertoire, or could it belong to anyone?
- Does it run into any anti-reference?
- Does it copy the look of an existing product? A homage is fine, without its name, logo and assets.

Recommend one, with the why. The metaphor may change in later phases, usually after a rejection;
when it changes, update the mapping.

## Phase 3 · Three divergent concepts

Three concepts that differ in more than color: typography, grid, density, idea of motion, image
treatment. Before drawing, write a mini brief for each (palette with hex, font pair, scale, grid,
the idea of motion in one sentence) and give each a name.

Draw each one as **the full first screen, at real size** (e.g. 1440×900) and **with the real
content** from the brief, not lorem ipsum or sample cards, on the `01 · Moodboard` page of the
canvas, the three side by side.

Below each first screen, draw its **spec board**, so the user compares systems and not only
pictures:

- **Palette**: swatches with hex and the role of each color.
- **Typography**: the font pair set in real text, with the scale.
- **Navigation**: how the person moves around, in the terms of the metaphor.
- **Motion**: the idea in one sentence, plus what moves and what stays still.

Look at a screenshot of each concept before showing it. Recommend one and hand the page over (see
"Handing over a round"). After the choice, record in `docs/decisions.md` the chosen one and why the
others lost.

## Phase 4 · Script and storyboard

**The script comes first**, on the `02 · Script` page, for the chosen concept only. It lists the
scenes or screens in order, and each one has:

- its goal: what the person understands or does there;
- the drafted copy, written from the brief's real material and in its voice, not a description of
  what the copy will be;
- visual and motion notes.

Say which scene is the main one, the one that carries the metaphor, and how the real content maps
onto it. Close the page with the layers that apply to every scene (a special mode, shortcuts, sound)
and what is left for later. Get the script approved before drawing the storyboard: fixing a sentence
is cheaper than redrawing a frame.

**The storyboard** starts with the main scene, usually in 4 to 6 numbered frames (F1, F2...), then
covers the key moments of the others. If the concept has an alternate mode or state, draw the same
screen before and after it.

Each scene's page opens with a **reading board**, so the user understands the sequence before looking
at any frame:

- the scene's name and, in two or three sentences, how many frames there are, at what size, what
  changes from one to the next and what is written below each;
- a timeline with every frame placed where it happens, from start to end of what drives the scene
  (scroll, time or the steps of a task), each with a short name. Mark what is fixed on screen and for
  how long, and where the scene hands over to the next;
- frames that don't belong to the sequence, such as an alternate mode, listed off the line with what
  opens them.

Each frame is the full screen at real size, with the real copy from the script. Directly below it, a
**caption strip**, visually separate from the interface:

- **Position**: the frame's number out of the total, its stretch of the timeline ("scroll 0 → 12%")
  and where it is in the metaphor.
- **What happens**: what enters, leaves and changes since the previous frame, and what is lit or
  still hidden.
- **Motion**: one line per element, with what moves, for how long and with which curve.
- **Without animation**: what the person sees with reduced motion or no JavaScript.

A static canvas doesn't run scroll, animation or keyboard shortcuts. Tell the user so when showing
the storyboard, and leave judging the rhythm to phase 5.

## Phase 5 · Throwaway prototype

A single-file HTML with no dependencies, in `prototypes/<name>/`. This is where you iterate:
changing costs little, and the user feels the rhythm and motion, which don't show on a static canvas. When
they approve a scene, capture the frames and update the storyboard with them.

Things to watch:

- Motion continuous and at 60 fps; jitter in short steps reads as dropped frames, not as style.
- Background rhythms start from the resting rhythms the product already has, not something faster.
- A 1 or 2 px flaw in a line is noticed. Check with a zoomed-in crop.

## Phase 6 · Rules and real code

Only now does the real stack come in. Before coding, move the craft rules that emerged into
`docs/decisions.md` (e.g. "one gesture = one stop", "reduced motion removes the movement, not the
fade", "no loose line ends"). Where possible, turn the rule into a test.

Run the design and accessibility skills as **review**: they point out problems, they don't decide
direction. Every new piece (favicon, share image, cover, social stories) goes back to the metaphor
and through the same proposal ritual.

## The proposal ritual (applies in every phase)

- 3 to 4 options, each with a letter and a name ("A · The shaft"), side by side on a numbered
  canvas page with the question in the title.
- One recommended, with the reason in one sentence.
- Say what each one sacrifices.
- Accept combinations and treat the combination as a new option, drawn.
- After the choice, record in `docs/decisions.md`: what was chosen, why, what was rejected.

## Handing over a round

Whenever you show canvas pages, the message that goes with them has:

- **What is on each page**: one line per option or scene, with the idea and what to look at.
- **What to check**: the copy is your draft, so ask the user to compare it with how they speak. List
  every detail that didn't come from them (a promise, a place, a deadline) and every illustrative
  value (scores, counters, sample quantities), quoting each one and saying where it is.
- **What the canvas can't show**, when it matters for the choice, and what you can draw instead.
- **The next step**, with the question the user has to answer.

Keep the list of invented details as short as you can: use a real fact, or leave the piece out. When
a layout only makes sense with a value you don't have, use a placeholder marked `[confirm]` on the
canvas. Nothing marked `[confirm]` reaches the real code: the user confirms it, replaces it or it
goes.

## Reading rejections

When the user rejects something, find out what bothered them before iterating; if it isn't clear,
ask ("was it the speed, the volume, the resemblance to something?"). Translate it into a rule and
note it in the "Rejections" section of `docs/decisions.md`. Examples: "too 3D" → thin technical
line; "looks like site X" → avoid effect Y; "too fast" → start from the resting rhythm.

## Short version

For a small project or a tight deadline, phases 1 to 3 already deliver most of the identity. Say so
at the start and let the user choose the size.

## What not to do

- Invent facts, numbers, clients or testimonials, or show a placeholder without saying it is one.
- Draw before the brief is approved.
- Deliver a single direction, without alternatives.
- Carry an identity from a previous project (metaphor, palette, fonts) into a new one: the method
  travels, the aesthetic doesn't.
- Recreate the look of an existing product, game or brand.
