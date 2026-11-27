"use client";

import { useActionState } from "react";
import { CampoFormulario } from "@/shared/ui/CampoFormulario";
import { Card } from "@/shared/ui/Card";
import { MENSAGEM_MAXIMA, NOME_MAXIMO, TIPOS_MANIFESTACAO } from "../domain/manifestacao";
import { BotaoEnviar } from "./BotaoEnviar";
import styles from "./Ouvidoria.module.css";

const ESTADO_INICIAL = { sucesso: false, mensagem: "", erros: {}, valores: null };

export function FormOuvidoria({ acao }) {
  const [estado, enviar] = useActionState(acao, ESTADO_INICIAL);
  const { erros } = estado;
  const valores = estado.valores ?? {};

  return (
    <Card as="form" action={enviar} aria-labelledby="titulo-form-ouvidoria" className={styles.formulario}>
      <h2 id="titulo-form-ouvidoria">Nova manifestação</h2>

      <CampoFormulario rotulo="Nome" erro={erros.nome}>
        {(props) => (
          <input {...props} name="nome" maxLength={NOME_MAXIMO} defaultValue={valores.nome} key={`nome-${valores.nome}`} />
        )}
      </CampoFormulario>

      <CampoFormulario rotulo="Tipo de Manifestação" erro={erros.tipo}>
        {(props) => (
          <select {...props} name="tipo" defaultValue={valores.tipo ?? TIPOS_MANIFESTACAO[0]} key={`tipo-${valores.tipo}`}>
            {TIPOS_MANIFESTACAO.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
          </select>
        )}
      </CampoFormulario>

      <CampoFormulario rotulo="Mensagem" erro={erros.mensagem}>
        {(props) => (
          <textarea
            {...props}
            name="mensagem"
            rows={4}
            maxLength={MENSAGEM_MAXIMA}
            defaultValue={valores.mensagem}
            key={`mensagem-${valores.mensagem}`}
          />
        )}
      </CampoFormulario>

      <BotaoEnviar />

      <p role="status" aria-live="polite" className={estado.sucesso ? styles.sucesso : styles.erro}>
        {estado.mensagem}
      </p>
    </Card>
  );
}
