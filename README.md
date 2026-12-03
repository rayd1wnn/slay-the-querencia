# Slay the Querencia

Roguelike de sobrevivência 2D visto de cima, no estilo Vampire Survivors, com a cultura gaúcha e o folclore do Rio Grande do Sul. Um jogo de um arquivo só, feito em HTML5 canvas, sem dependências.

**Jogar:** abra o `index.html` no navegador (ou use o link do GitHub Pages, se ativado).

## Controles

| Tecla | Ação |
|---|---|
| W A S D | mover |
| Mouse | mirar os ataques (disparam sozinhos) |
| Espaço | esquiva |
| P | pausar |
| M | som |
| 1 a 3 / R / B / X | escolher carta / rerrolar / banir / pular (subir de nível) |
| 1 a 4 / R / Enter | comprar / rerrolar / seguir (loja) |

## O que tem

- **Inimigos:** gaúcho fora-da-lei, tropeiro fantasma (atira), cavalo sem cabeça de Bagé (investe) e o lobisomem de São Sepé, chefe a cada 5 ondas, que evolui a cada aparição.
- **15 armas** (corpo a corpo, à distância, área e aliado), cada uma até o nível 6, quando evolui sozinha.
- **Mais de 30 melhorias** com 4 raridades (Comum, Rara, Épica, Lendária), pactos com desvantagem e uma melhoria lendária que corta projéteis.
- **Embruxamento:** escolher 4 pactos embruxados faz cair a noite e deixa os inimigos mais fortes.
- **Ouro e loja** entre as ondas (trancar e rerrolar), **baú do chefe**, e **rerrolar/banir** nas escolhas de nível.
- Mundo infinito gerado por pedaços, ondas infinitas e game over.

## Estrutura

```
index.html        jogo pronto para jogar (gerado)
src/src.html      código-fonte do jogo
src/sprites.json  sprites em base64
src/build.py      junta os dois e gera o index.html
tests/            scripts de teste com Playwright (simulações com bot)
```

Para mexer no jogo, edite `src/src.html` e rode `python3 src/build.py`.

## Testes

Os scripts em `tests/` usam [Playwright](https://playwright.dev) e um gancho de depuração (`window.__SQ`) para simular partidas. Eles abrem `file:///home/claude/game/index.html`; ajuste o caminho para o seu `index.html` antes de rodar (`npm i playwright && node tests/t6.js`).

## Créditos e arte

Os sprites do jogador, do fantasma tropeiro e do lobisomem foram fornecidos pelo autor. Confirme que você tem direito de distribuí-los antes de tornar o repositório público.
