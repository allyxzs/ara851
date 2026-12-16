import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { PEDIDO_DEMO, relatorioDemo } from "./demo.ts";
import { diagramaSVG, pedidoDeJson, relatorio } from "./retrato.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA_PADRAO = 8510;

function json(res: ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

export function criarServidor(): Server {
  return createServer((req: IncomingMessage, res: ServerResponse) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Content-Security-Policy", "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'");
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara851", porta: 8510 });
    } else if (url.pathname === "/api/demo") {
      json(res, 200, { pedido: PEDIDO_DEMO, relatorio: relatorioDemo(), diagrama: diagramaSVG(PEDIDO_DEMO) });
    } else if (url.pathname === "/api/retrato" && req.method === "POST") {
      let corpo = "";
      req.on("data", (c) => { corpo += c; if (corpo.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try {
          const pedido = pedidoDeJson(JSON.parse(corpo));
          json(res, 200, { pedido, relatorio: relatorio(pedido), diagrama: diagramaSVG(pedido) });
        } catch (e) {
          json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
        }
      });
    } else {
      json(res, 404, { erro: "não encontrado" });
    }
  });
}

export function servir(porta: number): void {
  criarServidor().listen(porta, "127.0.0.1", () => {
    console.log(`ARA 851 — estúdio aceso em http://127.0.0.1:${porta} (só nesta máquina; Ctrl+C apaga o softbox)`);
  });
}
