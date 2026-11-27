import { revalidatePath } from "next/cache";
import { registrarManifestacao } from "@/features/ouvidoria/application/registrarManifestacao";
import { adicionarManifestacao, listarManifestacoes } from "@/features/ouvidoria/data/manifestacoesRepository";
import { FormOuvidoria } from "@/features/ouvidoria/ui/FormOuvidoria";
import { MuralManifestacoes } from "@/features/ouvidoria/ui/MuralManifestacoes";
import styles from "@/features/ouvidoria/ui/Ouvidoria.module.css";

export const dynamic = "force-dynamic";

export default function OuvidoriaPage() {
  async function enviarManifestacao(estadoAnterior, formData) {
    "use server";

    const resultado = await registrarManifestacao(formData, { salvar: adicionarManifestacao });
    if (resultado.sucesso) {
      revalidatePath("/ouvidoria");
    }
    return resultado;
  }

  return (
    <>
      <h1>Ouvidoria Acadêmica</h1>
      <p>Envie um elogio, uma sugestão ou uma reclamação. As manifestações aparecem no mural público.</p>
      <div className={styles.grade}>
        <FormOuvidoria acao={enviarManifestacao} />
        <MuralManifestacoes manifestacoes={listarManifestacoes()} />
      </div>
    </>
  );
}
