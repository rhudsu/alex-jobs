"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SidebarCursos.module.css";

export function SidebarCursos({ cursos }) {
  const [expandida, setExpandida] = useState(true);
  const pathname = usePathname();

  return (
    <aside className={`${styles.sidebar} ${expandida ? "" : styles.recolhida}`}>
      <button
        type="button"
        className={styles.alternar}
        aria-expanded={expandida}
        aria-controls="lista-cursos"
        onClick={() => setExpandida((atual) => !atual)}
      >
        {expandida ? "« Recolher" : "»"}
        <span className={styles.somenteLeitor}>{expandida ? "" : "Expandir"} menu de cursos</span>
      </button>
      <nav aria-label="Cursos">
        <ul id="lista-cursos" className={styles.lista}>
          {cursos.map((curso) => {
            const href = `/cursos/${curso.id}`;
            const ativo = pathname === href;
            return (
              <li key={curso.id}>
                <Link
                  href={href}
                  prefetch={true}
                  className={`${styles.link} ${ativo ? styles.ativo : ""}`}
                  aria-current={ativo ? "page" : undefined}
                  title={curso.titulo}
                >
                  <span className={styles.numero}>{curso.id}</span>
                  <span className={expandida ? undefined : styles.somenteLeitor}>{curso.titulo}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
