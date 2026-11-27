import { Card } from "@/shared/ui/Card";
import styles from "./Dashboard.module.css";

export function SkeletonEvasao() {
  return (
    <Card aria-busy="true" aria-labelledby="titulo-skeleton-evasao" className={styles.bloco}>
      <h2 id="titulo-skeleton-evasao">Relatório Histórico de Evasão</h2>
      <p className={styles.carregando} role="status">
        Carregando relatório de evasão...
      </p>
      <div aria-hidden="true">
        {[90, 75, 82, 60].map((largura) => (
          <div key={largura} className={styles.linhaSkeleton} style={{ width: `${largura}%` }} />
        ))}
      </div>
    </Card>
  );
}
