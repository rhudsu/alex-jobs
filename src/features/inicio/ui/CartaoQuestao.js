import Link from "next/link";
import { Card } from "@/shared/ui/Card";
import styles from "./CartaoQuestao.module.css";

export function CartaoQuestao({ questao }) {
  const { numero, titulo, descricao, rota } = questao;

  return (
    <Card as="article" className={styles.cartao}>
      <p className={styles.numero}>Questão {numero}</p>
      <h2 className={styles.titulo}>{titulo}</h2>
      <p className={styles.descricao}>{descricao}</p>
      <Link href={rota} className={styles.link}>
        Abrir {rota}
      </Link>
    </Card>
  );
}
