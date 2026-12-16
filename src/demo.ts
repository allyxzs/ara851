import { relatorio } from "./retrato.ts";
import type { Pedido } from "./retrato.ts";

// Demo determinística e offline: sessão fictícia fixa.
export const PEDIDO_DEMO: Pedido = {
  conceito: "A violinista depois do concerto — cansaço bonito, luz de camarim",
  esquema: "rembrandt", enquadramento: "meio-corpo", fundo: "preto fosco",
};
export function relatorioDemo(): string {
  return "ARA 851 · sessão demo (fictícia, 2026-12-10)\n\n" + relatorio(PEDIDO_DEMO);
}
