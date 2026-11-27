import { SkeletonEvasao } from "@/features/dashboard/ui/SkeletonEvasao";
import { SkeletonMetricas } from "@/features/dashboard/ui/SkeletonMetricas";
import styles from "@/features/dashboard/ui/Dashboard.module.css";

export default function DashboardLoading() {
  return (
    <>
      <h1>Dashboard Analítico Acadêmico</h1>
      <p role="status">Carregando dashboard...</p>
      <div className={styles.grade}>
        <SkeletonMetricas />
        <SkeletonEvasao />
      </div>
    </>
  );
}
