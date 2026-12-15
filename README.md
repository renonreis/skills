# skills

**English** · [Português (Brasil)](README.pt-BR.md)

[![skills.sh](https://skills.sh/b/renonreis/skills)](https://skills.sh/renonreis/skills)
[![Validate](https://github.com/renonreis/skills/actions/workflows/validate.yml/badge.svg)](https://github.com/renonreis/skills/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Agent skills for design work, written for Claude Code and compatible with any agent that reads
`SKILL.md` files. Each folder under [`skills/`](skills/) is one skill: a `SKILL.md` with the
instructions and, when needed, a `references/` folder with templates the agent reads on demand.

| Skill | What it does |
|---|---|
| [groundwork](skills/groundwork/) | Lays the groundwork for a new project's visual identity, before any screen. |

## Install

### With the `skills` CLI (recommended)

Uses [skills.sh](https://skills.sh), which installs into Claude Code, Cursor, Codex and other
agents:

```sh
# one skill
npx skills add renonreis/skills --skill groundwork

# every skill in this repository
npx skills add renonreis/skills
```

Add `-g` to install for your user instead of the current project, and `-a claude-code` to pick the
agent. `npx skills add renonreis/skills --list` shows what's available.

### Manually

Claude Code reads user skills from `~/.claude/skills`. Clone the repository and link each skill
there, so a `git pull` updates it:

```sh
git clone https://github.com/renonreis/skills.git
cd skills
mkdir -p ~/.claude/skills
ln -s "$PWD/skills/groundwork" ~/.claude/skills/groundwork
```

### Using it

Type `/groundwork` in a session. The agent also calls the skill on its own when the request matches
its description.

## Getting help

Found a bug, or a skill did something unexpected? [Open an issue](https://github.com/renonreis/skills/issues)
with what you asked, what the agent did and what you expected.

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Everyone taking part agrees to
the [Code of Conduct](CODE_OF_CONDUCT.md).

## Changes

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE)
