import { render, screen } from "@testing-library/react";
import Inicio from "@app/page";

describe("página inicial", () => {
  it("lista as 5 questões com links para as rotas", () => {
    render(<Inicio />);
    const rotas = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(rotas).toEqual(["/cursos/1", "/projetos", "/dashboard", "/ouvidoria", "/portal"]);
  });
});
