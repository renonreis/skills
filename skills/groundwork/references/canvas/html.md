# Canvas: HTML

The canvas without a design tool. It always works, in any agent, and is the fallback when a design
tool is missing or fails.

## Layout

All canvas pages live in `prototypes/canvas/`, one self-contained HTML file per page, numbered like
the skill's pages:

```
prototypes/canvas/
  index.html              # list of pages, newest last, each with its question and the choice made
  01-moodboard.html
  02-script.html
  03-storyboard-<scene>.html
  07-contact-three-ways.html
```

- No dependencies and no build step. Web fonts from a CDN are fine; note them in the brief's
  constraints if the project can't load them.
- The page title is the question. Each option is a frame with a visible label (`A · The shaft`),
  its one-line rationale, what it sacrifices, and `Recommended` on one of them.

## Frames at real size

- Build each frame at its real size (e.g. a `1440×900` box), with the real content from the brief.
- To show options side by side, scale the frames down with CSS (`transform: scale(...)` with a
  matching wrapper size), and make each one open at full size on its own (an anchor or a
  `?frame=A` view). Never design at the scaled size.
- On `01-moodboard.html`, the spec board sits directly below its concept, with the same width.
- On `02-script.html`, the scenes go in order, one block each, and the layers that apply to every
  scene close the page.
- On storyboard pages, the reading board opens the page, and each point on its timeline links to its
  frame. The caption strip sits below the frame's box, outside the real-size screen.
- Keep the pages static, even though HTML could animate: motion goes in numbered frames here and runs
  in the phase 5 prototype.
- Rejected options move to a "History" section at the bottom of the page. Don't delete them.

## Reviewing

- If a browser or preview tool is available, open the page and take a screenshot of each frame at
  full size before showing the user.
- If not, tell the user which file to open and what to look at.

Phase 5 prototypes stay in `prototypes/<name>/`, separate from the canvas: they are for motion and
rhythm, the canvas is for choices.
