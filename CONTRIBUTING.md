# Contributing

**English** · [Português (Brasil)](CONTRIBUTING.pt-BR.md)

Thanks for wanting to help. Issues and pull requests are welcome, in English or Portuguese.

## What's welcome

- **Reports from real use.** A skill that triggered when it shouldn't, skipped a phase, invented
  something or produced a generic result. These are the most useful contributions.
- **Fixes and clarifications** to a `SKILL.md` or its templates.
- **Translations and doc fixes.**
- **Guides for other design tools.** The skills are validated with Paper and plain HTML. If you use
  one with Figma, Penpot or another tool, a guide in `skills/<name>/references/canvas/<tool>.md` is
  very welcome — see [Adding a canvas guide](#adding-a-canvas-guide).
- **New skills**, if they fit the repository's focus (design and identity work). Open an issue first
  to discuss the idea.

## Reporting a problem

[Open an issue](https://github.com/renonreis/skills/issues/new/choose) — the form asks for:

- the skill and the agent you used (e.g. Claude Code, Cursor);
- what you asked;
- what the agent did, and what you expected instead.

Leave out anything private about your project.

## Changing a skill

1. Fork the repository and create a branch.
2. Edit the skill under `skills/<name>/`. Keep the `name` and `description` frontmatter in
   `SKILL.md` valid: `name` is lowercase with hyphens and matches the folder.
3. Test it in a real session: install your local copy (see the
   [manual install](README.md#manually)) and run the skill on a sample project.
4. If the change affects what users read, update both `README.md` and `README.pt-BR.md`.
5. Add an entry under **Unreleased** in [`CHANGELOG.md`](CHANGELOG.md).
6. Run the checks (Node.js 22.20 or newer):

   ```sh
   npm install --no-save --no-package-lock yaml@2
   node scripts/validate.mjs
   ```

   They verify each `SKILL.md` frontmatter, the English/Portuguese pairs and relative links. The
   same checks, plus a discovery test with the `skills` CLI, run on every pull request.
7. Open a pull request describing the problem, the change and how you tested it. The checks don't
   tell whether a skill behaves well; your test in a real session does.

## Writing style

- `SKILL.md` and templates are written in English; the agent talks to each user in their language.
- User-facing docs exist in English (default) and Brazilian Portuguese (`*.pt-BR.md`). The
  changelog is English only.
- Short sentences, concrete examples, no invented facts.
- Skills stay project-agnostic: an example may illustrate the method, never prescribe an aesthetic.

## Adding a canvas guide

A canvas guide tells the agent how to draw the skill's pages and frames in one design tool. Use
[`paper.md`](skills/groundwork/references/canvas/paper.md) as the model. A guide is accepted when:

- the tool's MCP can create and edit frames, not only read them;
- you ran at least phases 3 and 4 of a real groundwork with it, and say so in the pull request
  (which agent, which version of the tool's MCP, what broke and how you worked around it);
- it only covers how to do things in the tool; the method stays in `SKILL.md`.

Not ready to write a guide? A [design tool report](https://github.com/renonreis/skills/issues/new?template=canvas-guide.yml)
helps too.

With a guide, add the tool to the "Validated canvases" list in `SKILL.md` and to the table in both skill
READMEs.

## Adding a new skill

Create `skills/<name>/` with:

- `SKILL.md` — frontmatter (`name`, `description`) and the instructions;
- `README.md` and `README.pt-BR.md` — what it does, for people;
- `references/` — optional templates the agent reads on demand.

Then add a row to the table in both root READMEs, add the skill to the list in
`.github/ISSUE_TEMPLATE/skill-behavior.yml`, and note it in `CHANGELOG.md`.

## Code of Conduct

Everyone taking part agrees to the [Code of Conduct](CODE_OF_CONDUCT.md).
