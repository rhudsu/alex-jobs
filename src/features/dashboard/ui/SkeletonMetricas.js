import { Card } from "@/shared/ui/Card";
import styles from "./Dashboard.module.css";

export function SkeletonMetricas() {
  return (
    <Card aria-busy="true" aria-labelledby="titulo-skeleton-metricas" className={styles.bloco}>
      <h2 id="titulo-skeleton-metricas">Métricas Rápidas</h2>
      <div className={styles.metricas} aria-hidden="true">
        {[1, 2, 3].map((item) => (
          <div key={item} className={`${styles.metrica} ${styles.metricaSkeleton}`} />
        ))}
      </div>
    </Card>
  );
}
