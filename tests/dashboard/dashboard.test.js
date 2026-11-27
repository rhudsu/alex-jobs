import { Suspense } from "react";
import { render, screen, within } from "@testing-library/react";
import DashboardPage, { dynamic } from "@app/dashboard/page";
import DashboardLoading from "@app/dashboard/loading";
import {
  ATRASO_EVASAO_MS,
  ATRASO_METRICAS_MS,
  buscarMetricasRapidas,
  buscarRelatorioEvasao,
} from "@/features/dashboard/data/metricasService";
import { BlocoEvasao } from "@/features/dashboard/ui/BlocoEvasao";
import { BlocoMetricas } from "@/features/dashboard/ui/BlocoMetricas";
import { SkeletonEvasao } from "@/features/dashboard/ui/SkeletonEvasao";

function estado(promise) {
  let atual = "pendente";
  promise.then(() => (atual = "resolvida"));
  return () => atual;
}

function encontrar(elemento, predicado) {
  if (!elemento || typeof elemento !== "object") return null;
  if (predicado(elemento)) return elemento;
  const filhos = [].concat(elemento.props?.children ?? []);
  for (const filho of filhos) {
    const achado = encontrar(filho, predicado);
    if (achado) return achado;
  }
  return null;
}

describe("metricasService", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("Bloco A resolve em 500 ms", async () => {
    expect(ATRASO_METRICAS_MS).toBe(500);
    const status = estado(buscarMetricasRapidas());
    await vi.advanceTimersByTimeAsync(499);
    expect(status()).toBe("pendente");
    await vi.advanceTimersByTimeAsync(1);
    expect(status()).toBe("resolvida");
  });

  it("Bloco B resolve em 3 segundos via Promise", async () => {
    expect(ATRASO_EVASAO_MS).toBe(3000);
    const status = estado(buscarRelatorioEvasao());
    await vi.advanceTimersByTimeAsync(2999);
    expect(status()).toBe("pendente");
    await vi.advanceTimersByTimeAsync(1);
    expect(status()).toBe("resolvida");
  });
});

describe("app/dashboard/page.js", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("é dinâmica, para buscar os dados a cada requisição", () => {
    expect(dynamic).toBe("force-dynamic");
  });

  it("libera a página com o Bloco A em 500 ms, sem esperar o Bloco B", async () => {
    const pagina = DashboardPage();
    const status = estado(pagina);

    await vi.advanceTimersByTimeAsync(ATRASO_METRICAS_MS);
    expect(status()).toBe("resolvida");

    const arvore = await pagina;
    expect(encontrar(arvore, (el) => el.type === BlocoMetricas)).not.toBeNull();

    const limite = encontrar(arvore, (el) => el.type === Suspense);
    expect(limite.props.fallback.type).toBe(SkeletonEvasao);

    const blocoB = encontrar(limite, (el) => el.type === BlocoEvasao);
    const statusB = estado(blocoB.props.relatorioPromise);
    await Promise.resolve();
    expect(statusB()).toBe("pendente");

    await vi.advanceTimersByTimeAsync(ATRASO_EVASAO_MS - ATRASO_METRICAS_MS);
    expect(statusB()).toBe("resolvida");
  });
});

describe("componentes do dashboard", () => {
  it("BlocoMetricas mostra alunos ativos, turmas e aprovação geral", () => {
    render(<BlocoMetricas metricas={{ alunosAtivos: 412, turmas: 18, aprovacaoGeral: 0.784 }} />);
    expect(screen.getByRole("heading", { name: "Métricas Rápidas" })).toBeInTheDocument();
    expect(screen.getByText("Alunos ativos").nextSibling).toHaveTextContent("412");
    expect(screen.getByText("Turmas").nextSibling).toHaveTextContent("18");
    expect(screen.getByText("Aprovação geral").nextSibling).toHaveTextContent("78,4%");
  });

  it("BlocoEvasao aguarda o relatório e mostra a tabela", async () => {
    const relatorio = [{ periodo: "2025/1", ingressantes: 100, evadidos: 10 }];
    render(await BlocoEvasao({ relatorioPromise: Promise.resolve(relatorio) }));
    const linha = screen.getByRole("row", { name: /2025\/1/ });
    expect(within(linha).getByText("10%")).toBeInTheDocument();
  });

  it("SkeletonEvasao indica carregamento de forma acessível", () => {
    render(<SkeletonEvasao />);
    expect(screen.getByRole("status")).toHaveTextContent("Carregando relatório de evasão");
    expect(screen.getByRole("region", { name: "Relatório Histórico de Evasão" })).toHaveAttribute("aria-busy", "true");
  });

  it("loading.js mostra feedback imediato", () => {
    render(<DashboardLoading />);
    expect(screen.getByText("Carregando dashboard...")).toBeInTheDocument();
  });
});
