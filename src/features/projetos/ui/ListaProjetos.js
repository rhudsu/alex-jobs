import { memo } from "react";
import { formatarDataIso } from "@/shared/lib/formatarData";
import { Button } from "@/shared/ui/Button";
import styles from "./ListaProjetos.module.css";

function ListaProjetos({ projetos, total, carregado, onRemover }) {
  return (
    <section aria-labelledby="titulo-lista-projetos">
      <h2 id="titulo-lista-projetos" className={styles.titulo}>
        Projetos cadastrados
      </h2>
      <p className={styles.contador} role="status">
        {carregado ? `${projetos.length} de ${total} projetos exibidos` : "Carregando projetos salvos..."}
      </p>
      {carregado && projetos.length === 0 && <p className={styles.vazio}>Nenhum projeto encontrado.</p>}
      {projetos.length > 0 && (
        <ul className={styles.lista}>
          {projetos.map((projeto) => (
            <li key={projeto.id} className={styles.item}>
              <div>
                <strong>{projeto.nome}</strong>
                <p className={styles.detalhes}>
                  {projeto.area} · prazo {formatarDataIso(projeto.prazo)}
                </p>
              </div>
              <Button variante="secundario" onClick={() => onRemover(projeto.id)} aria-label={`Remover ${projeto.nome}`}>
                Remover
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const ListaProjetosMemo = memo(ListaProjetos);
export { ListaProjetosMemo as ListaProjetos };
