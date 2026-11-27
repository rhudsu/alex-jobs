"use client";

import { useAcessibilidade } from "@app/providers";
import { Button } from "@/shared/ui/Button";
import styles from "./Portal.module.css";

export function BarraAcessibilidade() {
  const { altoContraste, fonteAmpliada, alternarContraste, alternarFonte } = useAcessibilidade();

  return (
    <div role="toolbar" aria-label="Acessibilidade" className={styles.barra}>
      <span className={styles.rotuloBarra}>Acessibilidade</span>
      <Button variante="secundario" aria-pressed={altoContraste} onClick={alternarContraste}>
        Alto contraste: {altoContraste ? "ativo" : "inativo"}
      </Button>
      <Button variante="secundario" aria-pressed={fonteAmpliada} onClick={alternarFonte}>
        Fonte: {fonteAmpliada ? "Ampliada" : "Normal"}
      </Button>
    </div>
  );
}
