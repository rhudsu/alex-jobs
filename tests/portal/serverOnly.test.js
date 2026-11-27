import { readFileSync } from "node:fs";

describe("barreira server-only", () => {
  it("o serviço de comunicados importa 'server-only' na primeira linha", () => {
    const codigo = readFileSync("src/features/portal/data/comunicadosService.js", "utf8");
    expect(codigo.split("\n")[0]).toBe('import "server-only";');
  });

  it("importar o serviço fora do ambiente de servidor falha", async () => {
    await expect(import("@/features/portal/data/comunicadosService")).rejects.toThrow(
      "This module cannot be imported from a Client Component module",
    );
  });
});
