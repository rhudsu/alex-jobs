import { AREAS } from "../domain/areas";
import styles from "./FiltrosProjetos.module.css";

export function FiltrosProjetos({ busca, area, onBuscaChange, onAreaChange }) {
  return (
    <div className={styles.filtros} role="search" aria-label="Filtrar projetos">
      <label className={styles.campo}>
        <span>Buscar por nome</span>
        <input type="search" value={busca} onChange={(evento) => onBuscaChange(evento.target.value)} />
      </label>
      <label className={styles.campo}>
        <span>Filtrar por área</span>
        <select value={area} onChange={(evento) => onAreaChange(evento.target.value)}>
          <option value="">Todas</option>
          {AREAS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
