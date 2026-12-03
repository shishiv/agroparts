import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SEMENTE_DA_AMOSTRA } from "../src/motor/agrupamento";

describe("pré-registro do F2", () => {
  it("congela a semente que a página usa para sortear a amostra", () => {
    const arquivo = new URL("../dados/preregistro/f2-agrupamento.json", import.meta.url);
    const preregistro = JSON.parse(readFileSync(arquivo, "utf8"));
    expect(preregistro.parametros.semente).toBe(SEMENTE_DA_AMOSTRA);
  });
});
