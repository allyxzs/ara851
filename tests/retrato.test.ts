import assert from "node:assert/strict";
import test from "node:test";
import { checklist, diagramaSVG, esquemaDe, poses, relatorio } from "../src/retrato.ts";
import { PEDIDO_DEMO } from "../src/demo.ts";

test("esquemas clássicos com ângulo e razão", () => {
  assert.equal(esquemaDe("rembrandt").angulo, 45);
  assert.equal(esquemaDe("split").razao, "8:1");
  assert.equal(esquemaDe("butterfly").angulo, 0);
});
test("esquema desconhecido falha com lista", () => {
  assert.throws(() => esquemaDe("neon"), /rembrandt/);
});
test("poses por enquadramento", () => {
  assert.equal(poses("close").length, 3);
  assert.ok(poses("inexistente").length >= 3);
});
test("checklist cita ângulo e fundo", () => {
  const c = checklist(PEDIDO_DEMO).join(" ");
  assert.ok(c.includes("45°") && c.includes("preto fosco"));
});
test("diagrama SVG posiciona softbox e câmera", () => {
  const svg = diagramaSVG(PEDIDO_DEMO);
  assert.ok(svg.includes("softbox 45°") && svg.includes("câmera") && svg.endsWith("</svg>\n"));
});
test("relatório completo", () => {
  const r = relatorio(PEDIDO_DEMO);
  assert.ok(r.includes("Rembrandt") && r.includes("Poses") && r.includes("Checklist"));
});
