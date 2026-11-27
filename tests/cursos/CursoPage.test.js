import { render, screen } from "@testing-library/react";
import { notFound } from "next/navigation";
import CursoPage from "@app/cursos/[id]/page";

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
}));

describe("app/cursos/[id]/page.js", () => {
  beforeEach(() => {
    vi.mocked(notFound).mockClear();
  });

  it("é um Server Component assíncrono que aguarda params", async () => {
    let resolvido = false;
    const params = new Promise((resolve) => setTimeout(() => {
      resolvido = true;
      resolve({ id: "1" });
    }, 10));

    const retorno = CursoPage({ params });
    expect(retorno).toBeInstanceOf(Promise);
    render(await retorno);
    expect(resolvido).toBe(true);
  });

  it("renderiza título, carga horária, ementa e pré-requisitos", async () => {
    render(await CursoPage({ params: Promise.resolve({ id: "1" }) }));

    expect(screen.getByRole("heading", { level: 1, name: "Sistemas Web" })).toBeInTheDocument();
    expect(screen.getByText(/Carga horária: 80 horas/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ementa" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Pré-requisitos" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").length).toBeGreaterThan(0);
    expect(notFound).not.toHaveBeenCalled();
  });

  it.each(["9", "abc", "1.5"])("dispara notFound() para id inexistente (%s)", async (id) => {
    await expect(CursoPage({ params: Promise.resolve({ id }) })).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFound).toHaveBeenCalledTimes(1);
  });
});

describe("pré-geração e metadados da rota /cursos/[id]", () => {
  it("gera um params para cada curso do catálogo e título por curso", async () => {
    const { generateStaticParams, generateMetadata } = await import("@app/cursos/[id]/page");
    expect(generateStaticParams()).toEqual([{ id: "1" }, { id: "2" }, { id: "3" }]);
    expect(await generateMetadata({ params: Promise.resolve({ id: "2" }) })).toEqual({
      title: "Banco de Dados | Catálogo de Cursos",
    });
    expect((await generateMetadata({ params: Promise.resolve({ id: "99" }) })).title).toBe("Curso não encontrado");
  });
});
