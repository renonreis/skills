# skills

[English](README.md) · **Português (Brasil)**

[![skills.sh](https://skills.sh/b/renonreis/skills)](https://skills.sh/renonreis/skills)
[![Validate](https://github.com/renonreis/skills/actions/workflows/validate.yml/badge.svg)](https://github.com/renonreis/skills/actions/workflows/validate.yml)
[![Licença: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Skills de agente pra trabalho de design, escritas pro Claude Code e compatíveis com qualquer agente
que leia arquivos `SKILL.md`. Cada pasta dentro de [`skills/`](skills/) é uma skill: um `SKILL.md`
com as instruções e, quando precisa, uma pasta `references/` com modelos que o agente lê sob
demanda.

| Skill | O que faz |
|---|---|
| [groundwork](skills/groundwork/README.pt-BR.md) | Prepara o terreno da identidade visual de um projeto novo, antes de qualquer tela. |

## Instalar

### Com o CLI `skills` (recomendado)

Usa o [skills.sh](https://skills.sh), que instala no Claude Code, Cursor, Codex e outros agentes:

```sh
# uma skill
npx skills add renonreis/skills --skill groundwork

# todas as skills do repositório
npx skills add renonreis/skills
```

Use `-g` pra instalar pro seu usuário em vez do projeto atual, e `-a claude-code` pra escolher o
agente. `npx skills add renonreis/skills --list` mostra o que está disponível.

### Manualmente

O Claude Code lê as skills de usuário em `~/.claude/skills`. Clone o repositório e ligue cada skill
lá com um link simbólico, assim um `git pull` já atualiza:

```sh
git clone https://github.com/renonreis/skills.git
cd skills
mkdir -p ~/.claude/skills
ln -s "$PWD/skills/groundwork" ~/.claude/skills/groundwork
```

### Usando

Digite `/groundwork` numa sessão. O agente também chama a skill sozinho quando o pedido combina com
a descrição dela.

## Ajuda

Achou um bug, ou uma skill fez algo inesperado? [Abra uma issue](https://github.com/renonreis/skills/issues)
com o que você pediu, o que o agente fez e o que você esperava. Pode escrever em português.

## Contribuir

Contribuições são bem-vindas — veja o [CONTRIBUTING.pt-BR.md](CONTRIBUTING.pt-BR.md). Quem participa
concorda com o [Código de Conduta](CODE_OF_CONDUCT.md)
([tradução em português](https://www.contributor-covenant.org/pt-br/version/2/1/code_of_conduct/)).

## Mudanças

Veja o [CHANGELOG.md](CHANGELOG.md) (em inglês).

## Licença

[MIT](LICENSE)
