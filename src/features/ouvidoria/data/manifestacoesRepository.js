import { esperar } from "@/shared/lib/esperar";

export const LATENCIA_GRAVACAO_MS = 800;

const armazenamento = globalThis.__manifestacoesOuvidoria ?? (globalThis.__manifestacoesOuvidoria = []);

export function listarManifestacoes() {
  return [...armazenamento].reverse();
}

export async function adicionarManifestacao({ nome, tipo, mensagem }, agora = new Date()) {
  await esperar(LATENCIA_GRAVACAO_MS);
  const manifestacao = {
    id: crypto.randomUUID(),
    nome,
    tipo,
    mensagem,
    criadaEm: agora.toISOString(),
  };
  armazenamento.push(manifestacao);
  return manifestacao;
}

export function limparManifestacoes() {
  armazenamento.length = 0;
}
