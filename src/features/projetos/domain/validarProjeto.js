import { AREAS } from "./areas";

export const NOME_MINIMO = 5;

export function validarNome(nome) {
  if (nome.trim().length < NOME_MINIMO) {
    return `O nome do projeto precisa ter pelo menos ${NOME_MINIMO} caracteres.`;
  }
  return null;
}

export function validarArea(area) {
  return AREAS.includes(area) ? null : "Selecione uma área temática.";
}

export function validarPrazo(prazo) {
  return /^\d{4}-\d{2}-\d{2}$/.test(prazo) ? null : "Informe o prazo de conclusão.";
}

export function validarProjeto({ nome, area, prazo }) {
  const erros = {};
  const erroNome = validarNome(nome);
  const erroArea = validarArea(area);
  const erroPrazo = validarPrazo(prazo);

  if (erroNome) erros.nome = erroNome;
  if (erroArea) erros.area = erroArea;
  if (erroPrazo) erros.prazo = erroPrazo;

  return erros;
}

export function projetoEhValido(erros) {
  return Object.keys(erros).length === 0;
}
