import assert from "node:assert/strict";
import test from "node:test";
import { relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo determinística", () => {
  assert.equal(relatorioDemo(), relatorioDemo());
  assert.ok(relatorioDemo().includes("violinista"));
});
test("gráfico determinístico com os 5 esquemas", () => {
  const g = gerarGrafico();
  assert.equal(g, gerarGrafico());
  for (const n of ["Rembrandt", "Butterfly", "Split", "Loop", "Contraluz"]) assert.ok(g.includes(n), n);
});
