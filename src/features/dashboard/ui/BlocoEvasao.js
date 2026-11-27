import { Card } from "@/shared/ui/Card";
import { formatarPercentual } from "./formatar";
import styles from "./Dashboard.module.css";

export function TabelaEvasao({ relatorio }) {
  return (
    <table className={styles.tabela}>
      <thead>
        <tr>
          <th scope="col">Período</th>
          <th scope="col">Ingressantes</th>
          <th scope="col">Evadidos</th>
          <th scope="col">Taxa de evasão</th>
        </tr>
      </thead>
      <tbody>
        {relatorio.map((linha) => (
          <tr key={linha.periodo}>
            <th scope="row">{linha.periodo}</th>
            <td>{linha.ingressantes}</td>
            <td>{linha.evadidos}</td>
            <td>{formatarPercentual(linha.evadidos / linha.ingressantes)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export async function BlocoEvasao({ relatorioPromise }) {
  const relatorio = await relatorioPromise;

  return (
    <Card aria-labelledby="titulo-bloco-b" className={styles.bloco}>
      <h2 id="titulo-bloco-b">Relatório Histórico de Evasão</h2>
      <TabelaEvasao relatorio={relatorio} />
    </Card>
  );
}
