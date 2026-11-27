import { act, renderHook } from "@testing-library/react";
import { CHAVE_PROJETOS, carregarProjetos, salvarProjetos } from "@/features/projetos/data/projetosStorage";
import { useProjetos } from "@/features/projetos/hooks/useProjetos";

const projeto = { id: "a", nome: "Portal do Aluno", area: "Frontend", prazo: "2026-12-01" };

describe("projetosStorage", () => {
  it("salva e carrega do localStorage", () => {
    salvarProjetos([projeto]);
    expect(JSON.parse(localStorage.getItem(CHAVE_PROJETOS))).toEqual([projeto]);
    expect(carregarProjetos()).toEqual([projeto]);
  });

  it("retorna lista vazia quando não há dados ou o JSON está corrompido", () => {
    expect(carregarProjetos()).toEqual([]);
    localStorage.setItem(CHAVE_PROJETOS, "{quebrado");
    expect(carregarProjetos()).toEqual([]);
    localStorage.setItem(CHAVE_PROJETOS, JSON.stringify({ nao: "lista" }));
    expect(carregarProjetos()).toEqual([]);
  });
});

describe("useProjetos", () => {
  it("carrega no useEffect os projetos já salvos", () => {
    salvarProjetos([projeto]);
    const { result } = renderHook(() => useProjetos());
    expect(result.current.carregado).toBe(true);
    expect(result.current.projetos).toEqual([projeto]);
  });

  it("não apaga os dados salvos ao montar", () => {
    salvarProjetos([projeto]);
    renderHook(() => useProjetos());
    expect(carregarProjetos()).toEqual([projeto]);
  });

  it("salva ao adicionar e remover, e os dados sobrevivem a uma nova montagem", () => {
    const { result, unmount } = renderHook(() => useProjetos());
    act(() => result.current.adicionarProjeto(projeto));
    expect(carregarProjetos()).toEqual([projeto]);
    unmount();

    const segunda = renderHook(() => useProjetos());
    expect(segunda.result.current.projetos).toEqual([projeto]);
    act(() => segunda.result.current.removerProjeto("a"));
    expect(carregarProjetos()).toEqual([]);
  });
});
