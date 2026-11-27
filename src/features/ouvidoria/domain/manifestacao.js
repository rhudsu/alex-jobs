export const TIPOS_MANIFESTACAO = ["Elogio", "Sugestão", "Reclamação"];
export const MENSAGEM_MINIMA = 10;
export const MENSAGEM_MAXIMA = 1000;
export const NOME_MAXIMO = 80;

export function validarManifestacao({ nome, tipo, mensagem }) {
  const erros = {};

  if (!nome.trim()) {
    erros.nome = "Informe seu nome.";
  } else if (nome.trim().length > NOME_MAXIMO) {
    erros.nome = `O nome pode ter no máximo ${NOME_MAXIMO} caracteres.`;
  }
  if (!TIPOS_MANIFESTACAO.includes(tipo)) {
    erros.tipo = "Escolha Elogio, Sugestão ou Reclamação.";
  }
  if (mensagem.trim().length < MENSAGEM_MINIMA) {
    erros.mensagem = `A mensagem precisa ter pelo menos ${MENSAGEM_MINIMA} caracteres.`;
  } else if (mensagem.trim().length > MENSAGEM_MAXIMA) {
    erros.mensagem = `A mensagem pode ter no máximo ${MENSAGEM_MAXIMA} caracteres.`;
  }

  return erros;
}
