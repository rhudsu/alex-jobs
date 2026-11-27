import { esperar } from "@/shared/lib/esperar";

export const ATRASO_METRICAS_MS = 500;
export const ATRASO_EVASAO_MS = 3000;

export async function buscarMetricasRapidas() {
  await esperar(ATRASO_METRICAS_MS);
  return {
    alunosAtivos: 412,
    turmas: 18,
    aprovacaoGeral: 0.784,
  };
}

export async function buscarRelatorioEvasao() {
  await esperar(ATRASO_EVASAO_MS);
  return [
    { periodo: "2024/1", ingressantes: 120, evadidos: 22 },
    { periodo: "2024/2", ingressantes: 110, evadidos: 17 },
    { periodo: "2025/1", ingressantes: 130, evadidos: 19 },
    { periodo: "2025/2", ingressantes: 115, evadidos: 12 },
  ];
}
