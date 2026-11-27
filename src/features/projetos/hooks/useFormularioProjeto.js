"use client";

import { useState } from "react";
import { projetoEhValido, validarProjeto } from "../domain/validarProjeto";

const VALORES_INICIAIS = { nome: "", area: "", prazo: "" };
const TOCADOS_INICIAIS = { nome: false, area: false, prazo: false };
const CAMPOS = Object.keys(VALORES_INICIAIS);

export function useFormularioProjeto() {
  const [valores, setValores] = useState(VALORES_INICIAIS);
  const [tocados, setTocados] = useState(TOCADOS_INICIAIS);

  const erros = validarProjeto(valores);
  const errosVisiveis = {
    nome: tocados.nome ? erros.nome : undefined,
    area: tocados.area ? erros.area : undefined,
    prazo: tocados.prazo ? erros.prazo : undefined,
  };

  function alterarCampo(campo, valor) {
    setValores((atuais) => ({ ...atuais, [campo]: valor }));
    setTocados((atuais) => (atuais[campo] ? atuais : { ...atuais, [campo]: true }));
  }

  // Devolve os campos inválidos na ordem do formulário (lista vazia = pode cadastrar).
  function validarTudo() {
    setTocados({ nome: true, area: true, prazo: true });
    return projetoEhValido(erros) ? [] : CAMPOS.filter((campo) => erros[campo]);
  }

  function limpar() {
    setValores(VALORES_INICIAIS);
    setTocados(TOCADOS_INICIAIS);
  }

  return { valores, errosVisiveis, alterarCampo, validarTudo, limpar };
}
