import { listarComunicadosInternos } from "@/features/portal/data/comunicadosService";
import { BarraAcessibilidade } from "@/features/portal/ui/BarraAcessibilidade";
import { MuralAvisos } from "@/features/portal/ui/MuralAvisos";

export default async function PortalPage() {
  const comunicados = await listarComunicadosInternos();

  return (
    <>
      <h1>Portal de Comunicados do IFMS</h1>
      <BarraAcessibilidade />
      <MuralAvisos comunicados={comunicados} />
    </>
  );
}
