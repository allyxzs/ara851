import assert from "node:assert/strict";
import test from "node:test";
import { executar, VERSAO } from "../src/main.ts";

test("versão e ajuda", () => {
  assert.equal(VERSAO, "1.0.0");
  assert.equal(executar(["--version"]), 0);
  assert.equal(executar(["--help"]), 0);
});
test("demo e comando desconhecido", () => {
  assert.equal(executar(["demo"]), 0);
  assert.equal(executar(["voar"]), 2);
});
