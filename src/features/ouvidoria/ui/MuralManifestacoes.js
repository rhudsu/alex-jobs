import { Card } from "@/shared/ui/Card";
import styles from "./Ouvidoria.module.css";

const formatoData = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Campo_Grande",
});

export function MuralManifestacoes({ manifestacoes }) {
  return (
    <Card aria-labelledby="titulo-mural-ouvidoria">
      <h2 id="titulo-mural-ouvidoria">Mural público</h2>
      {manifestacoes.length === 0 ? (
        <p className={styles.vazio}>Nenhuma manifestação registrada ainda.</p>
      ) : (
        <ul className={styles.mural}>
          {manifestacoes.map((item) => (
            <li key={item.id} className={styles.cartao}>
              <p className={styles.cabecalhoCartao}>
                <span className={styles.etiqueta}>{item.tipo}</span>
                <strong>{item.nome}</strong>
                <time dateTime={item.criadaEm}>{formatoData.format(new Date(item.criadaEm))}</time>
              </p>
              <p>{item.mensagem}</p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
