import { useId } from "react";
import styles from "./CampoFormulario.module.css";

export function CampoFormulario({ rotulo, erro, children }) {
  const id = useId();
  const idErro = `${id}-erro`;

  return (
    <div className={styles.campo}>
      <label htmlFor={id} className={styles.rotulo}>
        {rotulo}
      </label>
      {children({
        id,
        className: `${styles.controle} ${erro ? styles.invalido : ""}`,
        "aria-invalid": erro ? "true" : "false",
        "aria-describedby": erro ? idErro : undefined,
      })}
      {erro && (
        <p id={idErro} className={styles.erro}>
          {erro}
        </p>
      )}
    </div>
  );
}
