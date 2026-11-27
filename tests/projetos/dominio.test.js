import { criarProjeto } from "@/features/projetos/domain/criarProjeto";
import { filtrarProjetos } from "@/features/projetos/domain/filtrarProjetos";
import { projetoEhValido, validarNome, validarProjeto } from "@/features/projetos/domain/validarProjeto";

describe("validarProjeto", () => {
  it.each(["", "a", "abcd", "   abcd   "])("rejeita nome com menos de 5 caracteres (%j)", (nome) => {
    expect(validarNome(nome)).toMatch(/pelo menos 5 caracteres/);
  });

  it.each(["abcde", "Portal do Aluno"])("aceita nome com 5 ou mais caracteres (%j)", (nome) => {
    expect(validarNome(nome)).toBeNull();
  });

  it("exige área entre Frontend, Backend, Mobile e DevOps", () => {
    expect(validarProjeto({ nome: "Projeto X", area: "Design", prazo: "2026-12-10" })).toHaveProperty("area");
    for (const area of ["Frontend", "Backend", "Mobile", "DevOps"]) {
      expect(validarProjeto({ nome: "Projeto X", area, prazo: "2026-12-10" })).toEqual({});
    }
  });

  it("exige prazo no formato de data", () => {
    expect(validarProjeto({ nome: "Projeto X", area: "Mobile", prazo: "" })).toHaveProperty("prazo");
  });

  it("projetoEhValido só aceita objeto de erros vazio", () => {
    expect(projetoEhValido({})).toBe(true);
    expect(projetoEhValido({ nome: "x" })).toBe(false);
  });
});

describe("filtrarProjetos", () => {
  const projetos = [
    { id: "1", nome: "Portal do Aluno", area: "Frontend", prazo: "2026-12-01" },
    { id: "2", nome: "API de Matrícula", area: "Backend", prazo: "2026-12-02" },
    { id: "3", nome: "App de Ônibus", area: "Mobile", prazo: "2026-12-03" },
  ];

  it("sem filtros devolve todos", () => {
    expect(filtrarProjetos(projetos)).toHaveLength(3);
  });

  it("filtra por texto sem diferenciar maiúsculas e acentos", () => {
    expect(filtrarProjetos(projetos, { busca: "MATRICULA" }).map((p) => p.id)).toEqual(["2"]);
    expect(filtrarProjetos(projetos, { busca: "onibus" }).map((p) => p.id)).toEqual(["3"]);
  });

  it("filtra por área e combina com o texto", () => {
    expect(filtrarProjetos(projetos, { area: "Frontend" }).map((p) => p.id)).toEqual(["1"]);
    expect(filtrarProjetos(projetos, { busca: "de", area: "Backend" }).map((p) => p.id)).toEqual(["2"]);
    expect(filtrarProjetos(projetos, { busca: "portal", area: "Backend" })).toEqual([]);
  });

  it("não altera a lista original", () => {
    const copia = structuredClone(projetos);
    filtrarProjetos(projetos, { busca: "x", area: "Mobile" });
    expect(projetos).toEqual(copia);
  });
});

describe("criarProjeto", () => {
  it("gera id e remove espaços do nome", () => {
    expect(criarProjeto({ nome: "  Projeto X  ", area: "DevOps", prazo: "2026-12-10" }, () => "id-1")).toEqual({
      id: "id-1",
      nome: "Projeto X",
      area: "DevOps",
      prazo: "2026-12-10",
    });
  });
});
