export function criarProjeto({ nome, area, prazo }, gerarId = () => crypto.randomUUID()) {
  return { id: gerarId(), nome: nome.trim(), area, prazo };
}
