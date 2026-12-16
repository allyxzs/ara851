![demo](assets/demo.gif)

# ARA 851 · Retrato Artístico

![logo](assets/logo.svg)

**Um softbox, um fundo infinito e uma ideia — o resto é direção.**

Agente local e privado (TypeScript no Node 22+, zero dependências) para planejar retratos de estúdio: cinco esquemas clássicos de luz com ângulo, altura, razão e clima; diagrama SVG do setup visto de cima; poses por enquadramento e checklist da sessão — tudo antes de acender o softbox.

## O que faz

- **Esquemas de luz** — Rembrandt (45°, 4:1), Butterfly (0°, 2:1), Split (90°, 8:1), Loop (30°, 3:1) e Contraluz (135°), cada um com preenchimento, clima e uso típico.
- **Diagrama do setup** — SVG vista de cima com softbox posicionado pelo ângulo do esquema, modelo, fundo infinito e câmera.
- **Poses e conceito** — direções por enquadramento (close, meio-corpo, corpo inteiro) ligadas ao conceito da sessão.
- **Checklist do estúdio** — razão alvo, distância do fundo, foco no olho, cartão cinza e direção da pessoa.
- **Estúdio na web** — softbox aceso, fundo infinito curvo e banquinho, em `127.0.0.1:8510`.

## Demo (saída real, determinística e offline)

```text
ARA 851 · sessão demo (fictícia, 2026-12-10)

Conceito: A violinista depois do concerto — cansaço bonito, luz de camarim
Esquema: Rembrandt — softbox a 45°, acima da linha dos olhos, inclinado para baixo; razão 4:1.
Clima: dramático, pictórico, triângulo de luz na bochecha sombra. Uso típico: retrato clássico, personagem, baixa luz.
Enquadramento: meio-corpo · fundo: preto fosco

Poses para dirigir:
  1. ombros em diagonal, peso numa perna
  2. braços cruzados soltos ou mão no bolso
  3. sentado na borda do banquinho, cotovelos nos joelhos

Checklist do estúdio:
  □ softbox principal a 45° do eixo da câmera, acima da linha dos olhos, inclinado para baixo
  □ razão de luz alvo 4:1; preenchimento: rebatedor fraco ou nenhum
  □ fundo: preto fosco — conferir vinheta e distância do modelo (≥1,5 m)
  □ foco no olho mais próximo; abertura conforme o conceito
  □ balanço de branco travado; cartão cinza na primeira foto
  □ conversar com a pessoa: pose nasce de direção, não de ordem
  □ revisar no monitor com zoom: brilho na pele, fio solto, fundo sujo

Diagrama do setup: comando `diagrama` gera o SVG vista de cima.
```

![print do estúdio](assets/print.png)

![gráfico de razão de luz](assets/grafico.svg)

## Como rodar

```bash
./bin/ara851 demo                        # sessão fictícia da violinista
./bin/ara851 retrato exemplo/retrato.json  # conceito, esquema, poses, checklist
./bin/ara851 diagrama setup.svg          # diagrama do setup (demo)
./bin/ara851 grafico assets/grafico.svg
./bin/ara851 serve                       # estúdio em http://127.0.0.1:8510/
make check                               # testes + gráfico byte a byte
```

O pedido em `exemplo/retrato.json` traz `conceito`, `esquema`, `enquadramento` e `fundo`.

## API JSON (só nesta máquina)

- `GET /api/health` → `{"ok":true,"agente":"ara851","porta":8510}`
- `GET /api/demo` → pedido, relatório e diagrama da demo
- `POST /api/retrato` → recebe o pedido e devolve relatório + diagrama SVG

## Testes

`node --test tests/*.test.ts` cobre esquemas, poses, checklist, diagrama, demo/gráfico determinísticos, CLI e servidor (health, demo, POST, página, erro 400).

## Privacidade

Nada sai da máquina: servidor só em `127.0.0.1`, sem rede externa, sem telemetria, zero dependências. Esquema é ponto de partida — luz se acerta olhando a pessoa, não a tabela.

## Licença

MIT — Copyright (c) 2026 allyxzs.
