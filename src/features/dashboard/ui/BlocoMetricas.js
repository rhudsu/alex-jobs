import { Card } from "@/shared/ui/Card";
import { formatarPercentual } from "./formatar";
import styles from "./Dashboard.module.css";

export function BlocoMetricas({ metricas }) {
  const itens = [
    { rotulo: "Alunos ativos", valor: metricas.alunosAtivos },
    { rotulo: "Turmas", valor: metricas.turmas },
    { rotulo: "Aprovação geral", valor: formatarPercentual(metricas.aprovacaoGeral) },
  ];

  return (
    <Card aria-labelledby="titulo-bloco-a" className={styles.bloco}>
      <h2 id="titulo-bloco-a">Métricas Rápidas</h2>
      <dl className={styles.metricas}>
        {itens.map((item) => (
          <div key={item.rotulo} className={styles.metrica}>
            <dt>{item.rotulo}</dt>
            <dd>{item.valor}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
