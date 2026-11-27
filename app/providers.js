"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export const AcessibilidadeContext = createContext(null);

export function useAcessibilidade() {
  const contexto = useContext(AcessibilidadeContext);
  if (!contexto) {
    throw new Error("useAcessibilidade deve ser usado dentro de <Providers>.");
  }
  return contexto;
}

export default function Providers({ children }) {
  const [altoContraste, setAltoContraste] = useState(false);
  const [fonteAmpliada, setFonteAmpliada] = useState(false);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.dataset.contraste = altoContraste ? "alto" : "normal";
    raiz.dataset.fonte = fonteAmpliada ? "ampliada" : "normal";
  }, [altoContraste, fonteAmpliada]);

  const valor = useMemo(
    () => ({
      altoContraste,
      fonteAmpliada,
      alternarContraste: () => setAltoContraste((atual) => !atual),
      alternarFonte: () => setFonteAmpliada((atual) => !atual),
    }),
    [altoContraste, fonteAmpliada],
  );

  return <AcessibilidadeContext.Provider value={valor}>{children}</AcessibilidadeContext.Provider>;
}
