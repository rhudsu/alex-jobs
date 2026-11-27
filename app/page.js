import { questoes } from "@/features/inicio/data/questoes";
import { CartaoQuestao } from "@/features/inicio/ui/CartaoQuestao";
import styles from "./page.module.css";

export default function Inicio() {
  return (
    <>
      <h1 className={styles.titulo}>Parte II: Questões Práticas de Programação Web</h1>
      <p className={styles.subtitulo}>Cada questão é uma rota desta aplicação Next.js.</p>
      <div className={styles.grade}>
        {questoes.map((questao) => (
          <CartaoQuestao key={questao.numero} questao={questao} />
        ))}
      </div>
    </>
  );
}
