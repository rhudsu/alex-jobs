import { readFileSync } from "node:fs";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { revalidatePath } from "next/cache";
import { useFormStatus } from "react-dom";
import OuvidoriaPage, { dynamic } from "@app/ouvidoria/page";
import { registrarManifestacao } from "@/features/ouvidoria/application/registrarManifestacao";
import {
  LATENCIA_GRAVACAO_MS,
  adicionarManifestacao,
  limparManifestacoes,
  listarManifestacoes,
} from "@/features/ouvidoria/data/manifestacoesRepository";
import { validarManifestacao } from "@/features/ouvidoria/domain/manifestacao";
import { BotaoEnviar } from "@/features/ouvidoria/ui/BotaoEnviar";
import { FormOuvidoria } from "@/features/ouvidoria/ui/FormOuvidoria";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("react-dom", async (importOriginal) => {
  const original = await importOriginal();
  return { ...original, useFormStatus: vi.fn(original.useFormStatus) };
});

function formData(dados) {
  const fd = new FormData();
  Object.entries(dados).forEach(([campo, valor]) => fd.append(campo, valor));
  return fd;
}

function encontrar(elemento, predicado) {
  if (!elemento || typeof elemento !== "object") return null;
  if (predicado(elemento)) return elemento;
  for (const filho of [].concat(elemento.props?.children ?? [])) {
    const achado = encontrar(filho, predicado);
    if (achado) return achado;
  }
  return null;
}

const valida = { nome: "Ana", tipo: "Sugestão", mensagem: "Mais tomadas na biblioteca" };

describe("validarManifestacao", () => {
  it("aceita uma manifestação válida", () => {
    expect(validarManifestacao(valida)).toEqual({});
  });

  it.each(["", "curta", "123456789", "   abc     "])("rejeita mensagem com menos de 10 caracteres (%j)", (mensagem) => {
    expect(validarManifestacao({ ...valida, mensagem })).toHaveProperty("mensagem");
  });

  it("aceita exatamente 10 caracteres", () => {
    expect(validarManifestacao({ ...valida, mensagem: "1234567890" })).toEqual({});
  });

  it("aceita só Elogio, Sugestão e Reclamação", () => {
    expect(validarManifestacao({ ...valida, tipo: "Denúncia" })).toHaveProperty("tipo");
    ["Elogio", "Sugestão", "Reclamação"].forEach((tipo) => expect(validarManifestacao({ ...valida, tipo })).toEqual({}));
  });
});

describe("registrarManifestacao", () => {
  it("retorna objeto estruturado de erro e não salva quando inválida", async () => {
    const salvar = vi.fn();
    const resultado = await registrarManifestacao(formData({ ...valida, mensagem: "curta" }), { salvar });

    expect(salvar).not.toHaveBeenCalled();
    expect(resultado).toEqual({
      sucesso: false,
      mensagem: expect.any(String),
      erros: { mensagem: expect.stringContaining("10 caracteres") },
      valores: { ...valida, mensagem: "curta" },
    });
  });

  it("salva os campos Nome, Tipo e Mensagem quando válida", async () => {
    const salvar = vi.fn();
    const resultado = await registrarManifestacao(formData({ ...valida, nome: "  Ana  " }), { salvar });

    expect(salvar).toHaveBeenCalledWith(valida);
    expect(resultado.sucesso).toBe(true);
  });

  it("trata campos ausentes ou enviados como arquivo", async () => {
    const fd = new FormData();
    fd.append("mensagem", new Blob(["x"]));
    const resultado = await registrarManifestacao(fd, { salvar: vi.fn() });
    expect(Object.keys(resultado.erros).sort()).toEqual(["mensagem", "nome", "tipo"]);
  });
});

describe("manifestacoesRepository", () => {
  beforeEach(() => {
    limparManifestacoes();
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("grava em memória após a latência simulada e lista as mais novas primeiro", async () => {
    const primeira = adicionarManifestacao({ ...valida, nome: "Ana" });
    await vi.advanceTimersByTimeAsync(LATENCIA_GRAVACAO_MS - 1);
    expect(listarManifestacoes()).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(1);
    await primeira;

    const segunda = adicionarManifestacao({ ...valida, nome: "Bruno" });
    await vi.advanceTimersByTimeAsync(LATENCIA_GRAVACAO_MS);
    await segunda;

    expect(listarManifestacoes().map((m) => m.nome)).toEqual(["Bruno", "Ana"]);
  });
});

describe("app/ouvidoria/page.js", () => {
  beforeEach(() => {
    limparManifestacoes();
    vi.mocked(revalidatePath).mockClear();
  });

  it("declara a Server Action com 'use server' dentro do page.js", () => {
    const codigo = readFileSync("app/ouvidoria/page.js", "utf8");
    expect(codigo).toMatch(/async function enviarManifestacao\(estadoAnterior, formData\) \{\s+"use server";/);
    expect(dynamic).toBe("force-dynamic");
  });

  it("a action valida, persiste e chama revalidatePath('/ouvidoria')", async () => {
    vi.useFakeTimers();
    const arvore = OuvidoriaPage();
    const acao = encontrar(arvore, (el) => el.type === FormOuvidoria).props.acao;

    const invalida = await acao(null, formData({ ...valida, mensagem: "oi" }));
    expect(invalida.sucesso).toBe(false);
    expect(revalidatePath).not.toHaveBeenCalled();

    const pendente = acao(null, formData(valida));
    await vi.advanceTimersByTimeAsync(LATENCIA_GRAVACAO_MS);
    expect((await pendente).sucesso).toBe(true);
    expect(revalidatePath).toHaveBeenCalledWith("/ouvidoria");
    expect(listarManifestacoes()).toHaveLength(1);
    vi.useRealTimers();
  });
});

describe("FormOuvidoria", () => {
  it("mostra o erro do servidor ligado ao campo e mantém o texto digitado", async () => {
    const acao = vi.fn(async (_estado, fd) => registrarManifestacao(fd, { salvar: vi.fn() }));
    render(<FormOuvidoria acao={acao} />);

    await userEvent.type(screen.getByLabelText("Nome"), "Ana");
    await userEvent.selectOptions(screen.getByLabelText("Tipo de Manifestação"), "Reclamação");
    await userEvent.type(screen.getByLabelText("Mensagem"), "curta");
    await userEvent.click(screen.getByRole("button", { name: "Enviar manifestação" }));

    await vi.waitFor(() => expect(screen.getByLabelText("Mensagem")).toHaveAttribute("aria-invalid", "true"), { timeout: 2000 });
    const mensagem = screen.getByLabelText("Mensagem");
    expect(mensagem).toHaveAccessibleDescription(/10 caracteres/);
    expect(mensagem).toHaveValue("curta");
    expect(screen.getByLabelText("Tipo de Manifestação")).toHaveValue("Reclamação");
    expect(acao).toHaveBeenCalledTimes(1);
  });

  it("mostra a confirmação de sucesso", async () => {
    const acao = vi.fn(async (_estado, fd) => registrarManifestacao(fd, { salvar: vi.fn() }));
    render(<FormOuvidoria acao={acao} />);

    await userEvent.type(screen.getByLabelText("Nome"), "Ana");
    await userEvent.type(screen.getByLabelText("Mensagem"), "Mensagem longa o bastante");
    await userEvent.click(screen.getByRole("button", { name: "Enviar manifestação" }));

    expect(await screen.findByText("Manifestação registrada com sucesso.")).toBeInTheDocument();
  });

  it("desabilita o botão e troca o texto enquanto a action está pendente", async () => {
    let concluir;
    const acao = vi.fn(() => new Promise((resolve) => (concluir = resolve)));
    render(<FormOuvidoria acao={acao} />);

    await userEvent.click(screen.getByRole("button", { name: "Enviar manifestação" }));
    const botao = await screen.findByRole("button", { name: "Registrando manifestação..." });
    expect(botao).toBeDisabled();

    await act(async () => concluir({ sucesso: true, mensagem: "ok", erros: {}, valores: null }));
    expect(await screen.findByRole("button", { name: "Enviar manifestação" })).toBeEnabled();
  });
});

describe("BotaoEnviar", () => {
  it("usa useFormStatus para refletir o envio pendente", () => {
    vi.mocked(useFormStatus).mockReturnValueOnce({ pending: true });
    render(<BotaoEnviar />);
    expect(screen.getByRole("button")).toHaveTextContent("Registrando manifestação...");
    expect(screen.getByRole("button")).toBeDisabled();
  });
});

describe("limites de tamanho da manifestação", () => {
  it("rejeita nome e mensagem acima do máximo", async () => {
    const { validarManifestacao, NOME_MAXIMO, MENSAGEM_MAXIMA } = await import("@/features/ouvidoria/domain/manifestacao");
    const erros = validarManifestacao({
      nome: "a".repeat(NOME_MAXIMO + 1),
      tipo: "Elogio",
      mensagem: "b".repeat(MENSAGEM_MAXIMA + 1),
    });
    expect(erros.nome).toMatch(/no máximo/);
    expect(erros.mensagem).toMatch(/no máximo/);
  });
});
