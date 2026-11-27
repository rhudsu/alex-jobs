import { Suspense } from "react";
import { buscarMetricasRapidas, buscarRelatorioEvasao } from "@/features/dashboard/data/metricasService";
import { BlocoEvasao } from "@/features/dashboard/ui/BlocoEvasao";
import { BlocoMetricas } from "@/features/dashboard/ui/BlocoMetricas";
import { SkeletonEvasao } from "@/features/dashboard/ui/SkeletonEvasao";
import styles from "@/features/dashboard/ui/Dashboard.module.css";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const relatorioPromise = buscarRelatorioEvasao();
  const metricas = await buscarMetricasRapidas();

  return (
    <>
      <h1>Dashboard Analítico Acadêmico</h1>
      <div className={styles.grade}>
        <BlocoMetricas metricas={metricas} />
        <Suspense fallback={<SkeletonEvasao />}>
          <BlocoEvasao relatorioPromise={relatorioPromise} />
        </Suspense>
      </div>
    </>
  );
}
