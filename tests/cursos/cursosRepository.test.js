import { buscarCursoPorId, listarCursos } from "@/features/cursos/data/cursosRepository";

describe("cursosRepository", () => {
  it("lista os três cursos pré-cadastrados com os nomes do enunciado", () => {
    expect(listarCursos()).toEqual([
      { id: "1", titulo: "Sistemas Web" },
      { id: "2", titulo: "Banco de Dados" },
      { id: "3", titulo: "Engenharia de Software" },
    ]);
  });

  it("encontra um curso pelo id em texto ou número", () => {
    expect(buscarCursoPorId("2").titulo).toBe("Banco de Dados");
    expect(buscarCursoPorId(3).titulo).toBe("Engenharia de Software");
  });

  it.each(["9", "0", "abc", "", undefined])("retorna null para id inexistente (%s)", (id) => {
    expect(buscarCursoPorId(id)).toBeNull();
  });
});
