import { readFileSync } from "node:fs";
import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Providers, { AcessibilidadeContext, useAcessibilidade } from "@app/providers";
import PortalPage from "@app/portal/page";
import { listarComunicadosInternos } from "@/features/portal/data/comunicadosService";
import { BarraAcessibilidade } from "@/features/portal/ui/BarraAcessibilidade";
import { MuralAvisos } from "@/features/portal/ui/MuralAvisos";

vi.mock("server-only", () => ({}));

function FilhoServidor() {
  return <p>conteúdo vindo do servidor</p>;
}

describe("app/providers.js", () => {
  afterEach(() => {
    delete document.documentElement.dataset.contraste;
    delete document.documentElement.dataset.fonte;
  });

  it("é um Client Component que exporta o AcessibilidadeContext", () => {
    expect(readFileSync("app/providers.js", "utf8").trimStart().startsWith('"use client"')).toBe(true);
    expect(AcessibilidadeContext).toBeDefined();
  });

  it("renderiza os filhos recebidos por children sem alterá-los", () => {
    render(
      <Providers>
        <FilhoServidor />
      </Providers>,
    );
    expect(screen.getByText("conteúdo vindo do servidor")).toBeInTheDocument();
  });

  it("começa com contraste inativo e fonte normal, e alterna os dois", () => {
    const { result } = renderHook(() => useAcessibilidade(), { wrapper: Providers });
    expect(result.current.altoContraste).toBe(false);
    expect(result.current.fonteAmpliada).toBe(false);
    expect(document.documentElement.dataset).toMatchObject({ contraste: "normal", fonte: "normal" });

    act(() => result.current.alternarContraste());
    act(() => result.current.alternarFonte());
    expect(result.current.altoContraste).toBe(true);
    expect(result.current.fonteAmpliada).toBe(true);
    expect(document.documentElement.dataset).toMatchObject({ contraste: "alto", fonte: "ampliada" });
  });

  it("useAcessibilidade falha fora do provedor", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useAcessibilidade())).toThrow(/dentro de <Providers>/);
  });

  it("o layout raiz envolve a aplicação com Providers", () => {
    expect(readFileSync("app/layout.js", "utf8")).toMatch(/<Providers>[\s\S]*\{children\}[\s\S]*<\/Providers>/);
  });
});

describe("BarraAcessibilidade", () => {
  it("consome o contexto e alterna com aria-pressed", async () => {
    render(
      <Providers>
        <BarraAcessibilidade />
      </Providers>,
    );
    const contraste = screen.getByRole("button", { name: /Alto contraste/ });
    const fonte = screen.getByRole("button", { name: /Fonte/ });

    expect(contraste).toHaveAttribute("aria-pressed", "false");
    expect(fonte).toHaveTextContent("Fonte: Normal");

    await userEvent.click(contraste);
    await userEvent.click(fonte);
    expect(contraste).toHaveAttribute("aria-pressed", "true");
    expect(contraste).toHaveTextContent("Alto contraste: ativo");
    expect(fonte).toHaveTextContent("Fonte: Ampliada");
    expect(document.documentElement.dataset.fonte).toBe("ampliada");
  });
});

describe("app/portal/page.js", () => {
  it("é Server Component assíncrono (sem 'use client')", () => {
    expect(readFileSync("app/portal/page.js", "utf8")).not.toMatch(/use client/);
  });

  it("renderiza a barra no topo e o mural gerado no servidor abaixo", async () => {
    const arvore = await PortalPage();
    const tipos = arvore.props.children.map((filho) => filho.type);
    expect(tipos.indexOf(BarraAcessibilidade)).toBeLessThan(tipos.indexOf(MuralAvisos));

    render(<Providers>{arvore}</Providers>);
    const toolbar = screen.getByRole("toolbar", { name: "Acessibilidade" });
    const mural = screen.getByRole("region", { name: "Mural de comunicados internos" });
    expect(toolbar.compareDocumentPosition(mural) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getAllByRole("article")).toHaveLength((await listarComunicadosInternos()).length);
  });
});
