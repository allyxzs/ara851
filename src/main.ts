import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { relatorioDemo, PEDIDO_DEMO } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { diagramaSVG, pedidoDeJson, relatorio } from "./retrato.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";

export const VERSAO = "1.0.0";
const AJUDA = `ARA 851 · Retrato Artístico ${VERSAO}
Um softbox, um fundo infinito e uma ideia — o resto é direção.

Uso:
  ./bin/ara851 demo                     sessão fictícia (offline, determinística)
  ./bin/ara851 retrato exemplo/retrato.json   esquema, poses e checklist
  ./bin/ara851 diagrama [arquivo.svg]   setup vista de cima (demo)
  ./bin/ara851 grafico [arquivo.svg]    razão de luz por esquema
  ./bin/ara851 serve [--porta 8510]     estúdio em http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara851 --version
`;

export function executar(argv: string[]): number {
  const [cmd, ...resto] = argv;
  try {
    switch (cmd) {
      case undefined: case "--help": case "-h": case "help": console.log(AJUDA); return 0;
      case "--version": case "version": console.log("ara851 " + VERSAO); return 0;
      case "demo": process.stdout.write(relatorioDemo()); return 0;
      case "retrato": {
        if (!resto[0]) { console.error("uso: ara851 retrato exemplo/retrato.json"); return 2; }
        process.stdout.write(relatorio(pedidoDeJson(JSON.parse(readFileSync(resto[0], "utf-8")))));
        return 0;
      }
      case "diagrama": {
        const svg = diagramaSVG(PEDIDO_DEMO);
        if (resto[0]) { writeFileSync(resto[0], svg); console.log("diagrama gravado em", resto[0]); }
        else process.stdout.write(svg);
        return 0;
      }
      case "grafico": {
        const svg = gerarGrafico();
        if (resto[0]) { writeFileSync(resto[0], svg); console.log("gráfico gravado em", resto[0]); }
        else process.stdout.write(svg);
        return 0;
      }
      case "serve": {
        let porta = PORTA_PADRAO;
        const i = resto.indexOf("--porta");
        if (i >= 0) porta = Number(resto[i + 1]) || porta;
        servir(porta); return 0;
      }
      default: console.error("comando desconhecido:", cmd); console.log(AJUDA); return 2;
    }
  } catch (e) {
    console.error(e instanceof Error ? e.message : String(e)); return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = executar(process.argv.slice(2));
}
