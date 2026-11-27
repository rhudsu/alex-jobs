import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { AREAS } from "../domain/areas";
import { CampoFormulario } from "@/shared/ui/CampoFormulario";
import styles from "./FormProjeto.module.css";

export function FormProjeto({ valores, erros, onAlterar, onEnviar }) {
  function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const camposInvalidos = onEnviar() ?? [];
    // Leva o foco ao primeiro campo com erro, para o teclado e o leitor de tela chegarem direto nele.
    if (camposInvalidos.length > 0) {
      formulario.elements.namedItem(camposInvalidos[0])?.focus();
    }
  }

  return (
    <Card as="form" onSubmit={enviar} noValidate aria-labelledby="titulo-form-projeto">
      <h2 id="titulo-form-projeto" className={styles.titulo}>
        Novo projeto
      </h2>
      <div className={styles.linha}>
        <CampoFormulario rotulo="Nome do Projeto" erro={erros.nome}>
          {(props) => (
            <input
              {...props}
              name="nome"
              value={valores.nome}
              onChange={(evento) => onAlterar("nome", evento.target.value)}
            />
          )}
        </CampoFormulario>
        <CampoFormulario rotulo="Área Temática" erro={erros.area}>
          {(props) => (
            <select
              {...props}
              name="area"
              value={valores.area}
              onChange={(evento) => onAlterar("area", evento.target.value)}
            >
              <option value="">Selecione</option>
              {AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
        <CampoFormulario rotulo="Prazo de Conclusão" erro={erros.prazo}>
          {(props) => (
            <input
              {...props}
              type="date"
              name="prazo"
              value={valores.prazo}
              onChange={(evento) => onAlterar("prazo", evento.target.value)}
            />
          )}
        </CampoFormulario>
      </div>
      <Button type="submit" className={styles.botao}>
        Cadastrar projeto
      </Button>
    </Card>
  );
}
