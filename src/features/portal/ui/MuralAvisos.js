import { formatarDataIso } from "@/shared/lib/formatarData";
import { Card } from "@/shared/ui/Card";
import styles from "./Portal.module.css";

export function MuralAvisos({ comunicados }) {
  return (
    <section aria-labelledby="titulo-mural-avisos" className={styles.mural}>
      <h2 id="titulo-mural-avisos">Mural de comunicados internos</h2>
      <ul className={styles.lista}>
        {comunicados.map((comunicado) => (
          <li key={comunicado.id}>
            <Card as="article">
              <h3>{comunicado.titulo}</h3>
              <p className={styles.meta}>
                {comunicado.setor} · <time dateTime={comunicado.publicadoEm}>{formatarDataIso(comunicado.publicadoEm)}</time>
              </p>
              <p>{comunicado.conteudo}</p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
