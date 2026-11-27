import { listarCursos } from "@/features/cursos/data/cursosRepository";
import { SidebarCursos } from "@/features/cursos/ui/SidebarCursos";
import styles from "./layout.module.css";

export default function CursosLayout({ children }) {
  return (
    <div className={styles.cursos}>
      <SidebarCursos cursos={listarCursos()} />
      <div className={styles.conteudo}>{children}</div>
    </div>
  );
}
