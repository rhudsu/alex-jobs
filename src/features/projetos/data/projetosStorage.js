export const CHAVE_PROJETOS = "projetos-integradores";

function ehProjeto(item) {
  return item && typeof item.id === "string" && typeof item.nome === "string";
}

export function carregarProjetos(storage = window.localStorage) {
  try {
    const dados = JSON.parse(storage.getItem(CHAVE_PROJETOS) ?? "[]");
    return Array.isArray(dados) ? dados.filter(ehProjeto) : [];
  } catch {
    return [];
  }
}

export function salvarProjetos(projetos, storage = window.localStorage) {
  try {
    storage.setItem(CHAVE_PROJETOS, JSON.stringify(projetos));
  } catch {
    return false;
  }
  return true;
}
