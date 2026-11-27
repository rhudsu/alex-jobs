"use client";

import { useMemo, useState } from "react";
import { criarProjeto } from "@/features/projetos/domain/criarProjeto";
import { filtrarProjetos } from "@/features/projetos/domain/filtrarProjetos";
import { useFormularioProjeto } from "@/features/projetos/hooks/useFormularioProjeto";
import { useProjetos } from "@/features/projetos/hooks/useProjetos";
import { FiltrosProjetos } from "@/features/projetos/ui/FiltrosProjetos";
import { FormProjeto } from "@/features/projetos/ui/FormProjeto";
import { ListaProjetos } from "@/features/projetos/ui/ListaProjetos";
import styles from "./page.module.css";

export default function ProjetosPage() {
  const { projetos, carregado, adicionarProjeto, removerProjeto } = useProjetos();
  const formulario = useFormularioProjeto();
  const [busca, setBusca] = useState("");
  const [areaFiltro, setAreaFiltro] = useState("");

  const projetosFiltrados = useMemo(
    () => filtrarProjetos(projetos, { busca, area: areaFiltro }),
    [projetos, busca, areaFiltro],
  );

  function cadastrar() {
    const camposInvalidos = formulario.validarTudo();
    if (camposInvalidos.length === 0) {
      adicionarProjeto(criarProjeto(formulario.valores));
      formulario.limpar();
    }
    return camposInvalidos;
  }

  return (
    <>
      <h1>Projetos Integradores de ADS</h1>
      <p className={styles.introducao}>Cadastre e acompanhe os projetos. Os dados ficam salvos neste navegador.</p>
      <FormProjeto
        valores={formulario.valores}
        erros={formulario.errosVisiveis}
        onAlterar={formulario.alterarCampo}
        onEnviar={cadastrar}
      />
      <FiltrosProjetos busca={busca} area={areaFiltro} onBuscaChange={setBusca} onAreaChange={setAreaFiltro} />
      <ListaProjetos
        projetos={projetosFiltrados}
        total={projetos.length}
        carregado={carregado}
        onRemover={removerProjeto}
      />
    </>
  );
}
