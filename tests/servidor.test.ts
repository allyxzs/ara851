import assert from "node:assert/strict";
import test from "node:test";
import { criarServidor } from "../src/servidor.ts";
import type { AddressInfo } from "node:net";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const s = criarServidor();
  await new Promise<void>((r) => s.listen(0, "127.0.0.1", r));
  try { await fn(`http://127.0.0.1:${(s.address() as AddressInfo).port}`); }
  finally { s.close(); }
}

test("página é o estúdio com softbox e fundo infinito", async () => {
  await comServidor(async (base) => {
    const r = await fetch(base + "/");
    assert.equal(r.status, 200);
    const html = await r.text();
    for (const t of ["softbox", "fundo infinito", "banquinho", "127.0.0.1:8510"]) assert.ok(html.includes(t), t);
    assert.equal(r.headers.get("cache-control"), "no-store");
  });
});
test("health e demo", async () => {
  await comServidor(async (base) => {
    const h = await (await fetch(base + "/api/health")).json() as Record<string, unknown>;
    assert.deepEqual([h.ok, h.agente, h.porta], [true, "ara851", 8510]);
    const d = await (await fetch(base + "/api/demo")).json() as { relatorio: string };
    assert.ok(d.relatorio.includes("Rembrandt"));
  });
});
test("POST retrato split e erro 400", async () => {
  await comServidor(async (base) => {
    const r = await fetch(base + "/api/retrato", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conceito: "dualidade", esquema: "split", enquadramento: "close", fundo: "branco" }) });
    const j = await r.json() as { relatorio: string };
    assert.ok(j.relatorio.includes("90°"));
    const ruim = await fetch(base + "/api/retrato", { method: "POST", body: "{" });
    assert.equal(ruim.status, 400);
  });
});
