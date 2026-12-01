// Testes das contas da calculadora: rode com `npm test`.
import test from "node:test";
import assert from "node:assert/strict";
import { pricePerKg, suggestedKg } from "./party-planning.js";

test("lê o preço por quilo do cardápio", () => {
  assert.equal(pricePerKg("R$ 125,00/kg"), 125);
  assert.equal(pricePerKg("R$ 1.234,50/kg"), 1234.5);
  assert.equal(pricePerKg("R$ 7,50 / un"), null); // preço por unidade não entra na calculadora
});

test("sugere o tamanho do bolo pelo número de convidados", () => {
  assert.equal(suggestedKg(32), 3.5); // 3,2 kg arredonda para cima, de meio em meio quilo
  assert.equal(suggestedKg(7), 1); // pedido mínimo
  assert.equal(suggestedKg(0), null);
});
