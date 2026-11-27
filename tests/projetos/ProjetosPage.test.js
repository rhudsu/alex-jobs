import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjetosPage from "@app/projetos/page";
import { filtrarProjetos } from "@/features/projetos/domain/filtrarProjetos";
import { carregarProjetos, salvarProjetos } from "@/features/projetos/data/projetosStorage";

vi.mock("@/features/projetos/domain/filtrarProjetos", async (importOriginal) => {
  const original = await importOriginal();
  return { filtrarProjetos: vi.fn(original.filtrarProjetos) };
});

function campos() {
  return {
    nome: screen.getByLabelText("Nome do Projeto"),
    area: screen.getByLabelText("Área Temática"),
    prazo: screen.getByLabelText("Prazo de Conclusão"),
    enviar: screen.getByRole("button", { name: "Cadastrar projeto" }),
  };
}

async function cadastrar(nome, area, prazo) {
  const { nome: campoNome, area: campoArea, prazo: campoPrazo, enviar } = campos();
  await userEvent.type(campoNome, nome);
  await userEvent.selectOptions(campoArea, area);
  fireEvent.change(campoPrazo, { target: { value: prazo } });
  await userEvent.click(enviar);
}

describe("app/projetos/page.js", () => {
  beforeEach(() => {
    vi.mocked(filtrarProjetos).mockClear();
  });

  it("valida o nome em tempo real com borda, aria-invalid e aria-describedby", async () => {
    render(<ProjetosPage />);
    const { nome } = campos();

    expect(nome).toHaveAttribute("aria-invalid", "false");
    expect(nome).not.toHaveAttribute("aria-describedby");

    await userEvent.type(nome, "abc");
    expect(nome).toHaveAttribute("aria-invalid", "true");
    expect(nome.className).toMatch(/invalido/);
    const idErro = nome.getAttribute("aria-describedby");
    expect(document.getElementById(idErro)).toHaveTextContent("pelo menos 5 caracteres");
    expect(nome).toHaveAccessibleDescription(/pelo menos 5 caracteres/);

    await userEvent.type(nome, "de");
    expect(nome).toHaveAttribute("aria-invalid", "false");
    expect(nome).not.toHaveAttribute("aria-describedby");
    expect(nome.className).not.toMatch(/invalido/);
  });

  it("não cadastra com campos inválidos e mostra todos os erros", async () => {
    render(<ProjetosPage />);
    await userEvent.click(campos().enviar);

    const { nome, area, prazo } = campos();
    [nome, area, prazo].forEach((campo) => expect(campo).toHaveAttribute("aria-invalid", "true"));
    expect(screen.getByText("Nenhum projeto encontrado.")).toBeInTheDocument();
  });

  it("cadastra, limpa o formulário e salva no localStorage", async () => {
    render(<ProjetosPage />);
    await cadastrar("Portal do Aluno", "Frontend", "2026-12-10");

    const lista = screen.getByRole("list");
    expect(within(lista).getByText("Portal do Aluno")).toBeInTheDocument();
    expect(within(lista).getByText(/Frontend · prazo 10\/12\/2026/)).toBeInTheDocument();
    expect(campos().nome).toHaveValue("");
    expect(carregarProjetos()).toHaveLength(1);
  });

  it("mantém os projetos depois de recarregar a página", async () => {
    const { unmount } = render(<ProjetosPage />);
    await cadastrar("Portal do Aluno", "Frontend", "2026-12-10");
    unmount();

    render(<ProjetosPage />);
    expect(screen.getByText("Portal do Aluno")).toBeInTheDocument();
  });

  it("filtra por texto e por área temática", async () => {
    salvarProjetos([
      { id: "1", nome: "Portal do Aluno", area: "Frontend", prazo: "2026-12-01" },
      { id: "2", nome: "API de Notas", area: "Backend", prazo: "2026-12-02" },
      { id: "3", nome: "Pipeline de Deploy", area: "DevOps", prazo: "2026-12-03" },
    ]);
    render(<ProjetosPage />);

    await userEvent.type(screen.getByLabelText("Buscar por nome"), "api");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("API de Notas")).toBeInTheDocument();

    await userEvent.clear(screen.getByLabelText("Buscar por nome"));
    await userEvent.selectOptions(screen.getByLabelText("Filtrar por área"), "DevOps");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Pipeline de Deploy")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 de 3 projetos exibidos");
  });

  it("useMemo evita refazer a filtragem enquanto se digita no formulário", async () => {
    salvarProjetos([{ id: "1", nome: "Portal do Aluno", area: "Frontend", prazo: "2026-12-01" }]);
    render(<ProjetosPage />);
    const chamadasAntes = vi.mocked(filtrarProjetos).mock.calls.length;

    await userEvent.type(campos().nome, "Projeto novo");
    expect(vi.mocked(filtrarProjetos).mock.calls.length).toBe(chamadasAntes);

    await userEvent.type(screen.getByLabelText("Buscar por nome"), "p");
    expect(vi.mocked(filtrarProjetos).mock.calls.length).toBe(chamadasAntes + 1);
  });

  it("a página é um Client Component", async () => {
    const fs = await import("node:fs");
    const codigo = fs.readFileSync("app/projetos/page.js", "utf8");
    expect(codigo.trimStart().startsWith('"use client"')).toBe(true);
  });
});

describe("ListaProjetos", () => {
  it("mostra aviso de carregamento antes de ler o localStorage", async () => {
    const { ListaProjetos } = await import("@/features/projetos/ui/ListaProjetos");
    render(<ListaProjetos projetos={[]} total={0} carregado={false} onRemover={() => {}} />);
    expect(screen.getByRole("status")).toHaveTextContent("Carregando projetos salvos...");
    expect(screen.queryByText("Nenhum projeto encontrado.")).not.toBeInTheDocument();
  });
});

describe("erro do nome depois de apagar o texto", () => {
  it("continua visível, para o botão não mudar de lugar no clique", async () => {
    render(<ProjetosPage />);
    const nome = screen.getByLabelText("Nome do Projeto");
    await userEvent.type(nome, "abc");
    await userEvent.clear(nome);
    expect(nome).toHaveAttribute("aria-invalid", "true");
  });
});

describe("envio com erro", () => {
  it("leva o foco ao primeiro campo inválido", async () => {
    render(<ProjetosPage />);
    await userEvent.type(screen.getByLabelText("Nome do Projeto"), "Projeto válido");
    await userEvent.click(screen.getByRole("button", { name: "Cadastrar projeto" }));
    expect(screen.getByLabelText("Área Temática")).toHaveFocus();
  });
});
