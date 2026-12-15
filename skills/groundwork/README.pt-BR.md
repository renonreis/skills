# groundwork

[English](README.md) · **Português (Brasil)**

> Interface única não sai de pedir "uma interface bonita".

Uma skill de agente pra criar a identidade visual de um projeto novo na ordem certa: primeiro o
terreno, depois a obra. Serve pra qualquer projeto: site, landing, app, produto, pessoal ou de
cliente.

## Por que existe

Quando o pedido começa pelo desenho, o resultado cai na média: bonito e genérico. O que deixa uma
interface com cara própria vem antes:

1. **Material bruto.** Fatos reais, repertório, anti-referências, a voz de quem está por trás.
2. **Uma metáfora que vira estrutura.** Ela decide o que é seção, item, navegação e ícone. Se só
   enfeita, é fantasia.
3. **Escolhas entre propostas.** O agente propõe, recomenda uma e explica. Quem escolhe é você.

Quando a metáfora está certa, tudo sai da mesma ideia — as seções, a navegação, o favicon, a imagem
de compartilhamento — e é isso que dá a sensação de único.

## As fases

A skill não passa de uma fase pra outra sem você escolher.

| Fase | O que acontece | O que fica |
|---|---|---|
| 1 · Sondagem | Entrevista em rodadas curtas: a história numa frase, fatos reais, quem usa, repertório, anti-referências, princípios, voz e restrições. | `docs/groundwork/brief.md` |
| 2 · Metáfora | De 3 a 5 metáforas, cada uma com a tabela que liga o produto à metáfora, e uma recomendada. | `docs/groundwork/metaphors.md` |
| 3 · Conceitos | Três conceitos bem diferentes, cada um com a primeira tela inteira, no tamanho real e com o conteúdo de verdade, e uma prancha de specs embaixo: paleta, tipografia, navegação e movimento. | Página `01 · Moodboard` no canvas |
| 4 · Roteiro e storyboard | Primeiro o roteiro: cada cena com objetivo, texto rascunhado e notas de visual e movimento. Depois que você aprova, o storyboard: uma prancha de leitura com a linha do tempo da cena e os quadros em tela cheia, cada um com uma legenda que diz o que acontece, o movimento e a versão sem animação. | Páginas de roteiro e storyboard |
| 5 · Protótipo | HTML num arquivo só, sem dependências, pra iterar barato e sentir o ritmo. | `prototypes/` |
| 6 · Regras e código | As regras de ofício viram texto e, onde der, teste. Só então entra a stack real. | `docs/decisions.md` |

Os nomes de arquivo e de página saem em inglês por padrão. Se preferir em português, é só pedir: o
agente conversa na sua língua e segue a que você escolher pros arquivos.

Pra projeto pequeno, as fases 1 a 3 já entregam a maior parte da identidade.

## Os combinados

- **Toda escolha segue o mesmo ritual:** de 3 a 4 opções numa página numerada do canvas, com letra e
  nome, uma recomendada, o que cada uma sacrifica, e combinações aceitas ("A com B").
- **Toda recusa vira regra.** "Muito 3D" vira traço técnico fino; "rápido demais" vira partir do
  ritmo de repouso do próprio produto. Fica tudo na seção "Rejections" do `docs/decisions.md`.
- **Skills de design são revisão, não direção.** Direções geradas por skills de design a partir de
  um brief neutro tendem a sair genéricas; a direção feita na conversa, com todo o contexto, ganha.
- **Nada inventado.** Número, cliente ou depoimento sem confirmação fica fora. Se um layout
  precisar de um valor provisório, ele vai marcado com `[confirm]` e listado quando o agente mostrar
  a página.
- **O método viaja, a estética não.** Uma identidade feita pra um projeto não é reaproveitada em
  outro.

## Instalar

```sh
npx skills add renonreis/skills --skill groundwork
```

Depois é só digitar `/groundwork` numa sessão, ou descrever o que você quer criar. Veja o
[README do repositório](../../README.pt-BR.md#instalar) pra outras opções.

## Ferramentas de design

Conceitos, storyboards e propostas são desenhados num **canvas**. A skill funciona com qualquer
ferramenta de design em que o agente consiga escrever via MCP, e cai pra arquivos HTML quando não há
nenhuma. No começo da fase 3 o agente pergunta qual usar.

| Canvas | Situação |
|---|---|
| [Paper](https://paper.design) (MCP) | Validado |
| HTML (sem ferramenta de design) | Validado — o padrão quando não há ferramenta conectada |
| Figma, Penpot e outros | Não validados. Deve funcionar se o MCP da ferramenta cria e edita frames, e não só lê. |

Usou com outra ferramenta? [Abra uma issue](https://github.com/renonreis/skills/issues) contando
como foi, ou contribua um guia em `references/canvas/` (veja o
[CONTRIBUTING](../../CONTRIBUTING.pt-BR.md)).

## Arquivos

- [`SKILL.md`](SKILL.md) — as instruções que o agente segue (em inglês).
- [`references/brief.md`](references/brief.md) — modelo do brief.
- [`references/decisions.md`](references/decisions.md) — modelo do registro de decisões.
- [`references/canvas/`](references/canvas/) — um guia por canvas validado.

## Requisitos

- Um agente com suporte a skills, como o Claude Code.
- Opcional: uma ferramenta de design conectada por MCP (veja [Ferramentas de design](#ferramentas-de-design)).
