# Contribuindo

[English](CONTRIBUTING.md) · **Português (Brasil)**

Obrigado por querer ajudar. Issues e pull requests são bem-vindos, em português ou inglês.

## O que é bem-vindo

- **Relatos de uso real.** Uma skill que disparou quando não devia, pulou uma fase, inventou algo ou
  entregou um resultado genérico. São as contribuições mais úteis.
- **Correções e esclarecimentos** num `SKILL.md` ou nos modelos.
- **Traduções e correções na documentação.**
- **Guias pra outras ferramentas de design.** As skills são validadas com Paper e HTML puro. Se você
  usa uma delas com Figma, Penpot ou outra ferramenta, um guia em
  `skills/<nome>/references/canvas/<ferramenta>.md` é muito bem-vindo — veja
  [Adicionando um guia de canvas](#adicionando-um-guia-de-canvas).
- **Skills novas**, se combinarem com o foco do repositório (design e identidade). Abra uma issue
  antes pra conversar sobre a ideia.

## Relatando um problema

[Abra uma issue](https://github.com/renonreis/skills/issues/new/choose) — o formulário pede:

- a skill e o agente que você usou (ex.: Claude Code, Cursor);
- o que você pediu;
- o que o agente fez, e o que você esperava.

Deixe de fora o que for privado do seu projeto.

## Mudando uma skill

1. Faça um fork do repositório e crie uma branch.
2. Edite a skill em `skills/<nome>/`. Mantenha válido o frontmatter `name` e `description` do
   `SKILL.md`: `name` em minúsculas com hífens, igual ao nome da pasta.
3. Teste numa sessão de verdade: instale sua cópia local (veja a
   [instalação manual](README.pt-BR.md#manualmente)) e rode a skill num projeto de exemplo.
4. Se a mudança afeta o que as pessoas leem, atualize o `README.md` e o `README.pt-BR.md`.
5. Adicione uma entrada em **Unreleased** no [`CHANGELOG.md`](CHANGELOG.md).
6. Rode as verificações (Node.js 22.20 ou mais novo):

   ```sh
   npm install --no-save --no-package-lock yaml@2
   node scripts/validate.mjs
   ```

   Elas conferem o frontmatter de cada `SKILL.md`, os pares inglês/português e os links relativos.
   As mesmas verificações, mais um teste de descoberta com o CLI `skills`, rodam em todo pull
   request.
7. Abra um pull request descrevendo o problema, a mudança e como você testou. As verificações não
   dizem se a skill se comporta bem; o seu teste numa sessão de verdade diz.

## Estilo de escrita

- `SKILL.md` e modelos ficam em inglês; o agente conversa com cada pessoa na língua dela.
- A documentação pra pessoas existe em inglês (padrão) e português do Brasil (`*.pt-BR.md`). O
  changelog fica só em inglês.
- Frases curtas, exemplos concretos, nada inventado.
- As skills são agnósticas de projeto: um exemplo pode ilustrar o método, nunca impor uma estética.

## Adicionando um guia de canvas

Um guia de canvas diz ao agente como desenhar as páginas e frames da skill numa ferramenta de
design. Use o [`paper.md`](skills/groundwork/references/canvas/paper.md) como modelo. O guia é
aceito quando:

- o MCP da ferramenta cria e edita frames, e não só lê;
- você rodou pelo menos as fases 3 e 4 de um groundwork de verdade com ela, e conta isso no pull
  request (qual agente, qual versão do MCP da ferramenta, o que quebrou e como contornou);
- ele cobre só como fazer as coisas na ferramenta; o método fica no `SKILL.md`.

Ainda não dá pra escrever um guia? Um [relato de ferramenta de design](https://github.com/renonreis/skills/issues/new?template=canvas-guide.yml)
já ajuda.

Com o guia pronto, adicione a ferramenta na lista "Validated canvases" do `SKILL.md` e na tabela dos dois
READMEs da skill.

## Adicionando uma skill

Crie `skills/<nome>/` com:

- `SKILL.md` — frontmatter (`name`, `description`) e as instruções;
- `README.md` e `README.pt-BR.md` — o que ela faz, pra pessoas;
- `references/` — modelos opcionais que o agente lê sob demanda.

Depois adicione uma linha na tabela dos dois READMEs da raiz, inclua a skill na lista do
`.github/ISSUE_TEMPLATE/skill-behavior.yml` e registre no `CHANGELOG.md`.

## Código de Conduta

Quem participa concorda com o [Código de Conduta](CODE_OF_CONDUCT.md)
([tradução em português](https://www.contributor-covenant.org/pt-br/version/2/1/code_of_conduct/)).
