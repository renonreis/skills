# Canvas: Paper

[Paper](https://paper.design) through its MCP server. Validated with this skill.

## Before drawing

- Read Paper's own guide once per session: `get_guide` with topic `paper-mcp-instructions`. It is
  the source of truth for its tools; if it disagrees with this file, follow it.
- `get_basic_info` shows the open file, its pages, artboards and fonts. `get_selection` shows what
  the user is looking at.
- Call `get_font_family_info` before the first typographic styling, and prefer the families the file
  already lists unless the brief says otherwise.

## Pages and frames

- One Paper file per project. Create one page per canvas page (`create_page`), named exactly as the
  skill numbers them (`01 · Moodboard`, `07 · Contact — Three ways`).
- One artboard per option, at real size (e.g. 1440×900), side by side, named with letter and name
  (`A · The shaft`). Put the question in the page name.
- On `01 · Moodboard`, the spec board is a second artboard directly below its concept, with the same
  width, named `A · The shaft — Specs`.
- On `02 · Script`, use one artboard per scene, in order, and a last one for the layers that apply to
  every scene.
- On storyboard pages, the first artboard is the reading board (`Storyboard · Reading`), as wide as
  the frames. Then one artboard per frame, named with number and moment (`F1 · Entrance`), holding
  the screen at real size and the caption strip below it: a 1440×900 screen makes a taller artboard.
- Rejected options move below the current ones under a "History" label. Don't delete them.

## Drawing

- Add roughly one visual group per `write_jsx` call. When an option is a variation of another,
  `duplicate_nodes` and then `update_styles` / `set_text_content` is faster than rewriting.
- When content clips, set the artboard height to `fit-content` with `update_styles` instead of
  guessing a fixed height.
- Review with `get_screenshot` after every meaningful change, and before showing the user.
- Call `finish_working_on_nodes` when done with a round.
- Never show node IDs to the user.

## What it doesn't show

Paper is static: no scroll, animation or working shortcuts. Show motion as numbered frames, and an
alternate mode as two artboards of the same screen (`duplicate_nodes`, then restyle the copy).

## Moving to code

In phase 6, read exact values with `get_computed_styles`, `export_jsx` and `get_fill_image` instead
of reading sizes or colors off screenshots.
