import { Card } from "@/shared/ui/Card";
import styles from "./DetalheCurso.module.css";

export function DetalheCurso({ curso }) {
  return (
    <Card as="article" className={styles.detalhe}>
      <h1>{curso.titulo}</h1>
      <p className={styles.carga}>Carga horária: {curso.cargaHoraria} horas</p>
      <section>
        <h2>Ementa</h2>
        <p>{curso.ementa}</p>
      </section>
      <section>
        <h2>Pré-requisitos</h2>
        <ul className={styles.lista}>
          {curso.preRequisitos.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </Card>
  );
}
