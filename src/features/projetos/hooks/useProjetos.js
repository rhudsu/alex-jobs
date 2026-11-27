"use client";

import { useCallback, useEffect, useState } from "react";
import { carregarProjetos, salvarProjetos } from "../data/projetosStorage";

export function useProjetos() {
  const [estado, setEstado] = useState({ projetos: [], carregado: false });

  useEffect(() => {
    // localStorage só existe no navegador: ler aqui evita divergência de hidratação com o HTML do servidor.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEstado({ projetos: carregarProjetos(), carregado: true });
  }, []);

  useEffect(() => {
    if (estado.carregado) {
      salvarProjetos(estado.projetos);
    }
  }, [estado]);

  const adicionarProjeto = useCallback((projeto) => {
    setEstado((atual) => ({ ...atual, projetos: [...atual.projetos, projeto] }));
  }, []);

  const removerProjeto = useCallback((id) => {
    setEstado((atual) => ({ ...atual, projetos: atual.projetos.filter((projeto) => projeto.id !== id) }));
  }, []);

  return { projetos: estado.projetos, carregado: estado.carregado, adicionarProjeto, removerProjeto };
}
