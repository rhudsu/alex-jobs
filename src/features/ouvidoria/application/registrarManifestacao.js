import { validarManifestacao } from "../domain/manifestacao";

function lerCampo(formData, campo) {
  const valor = formData.get(campo);
  return typeof valor === "string" ? valor : "";
}

export async function registrarManifestacao(formData, { salvar }) {
  const dados = {
    nome: lerCampo(formData, "nome").trim(),
    tipo: lerCampo(formData, "tipo"),
    mensagem: lerCampo(formData, "mensagem").trim(),
  };
  const erros = validarManifestacao(dados);

  if (Object.keys(erros).length > 0) {
    return {
      sucesso: false,
      mensagem: "Não foi possível registrar. Corrija os campos destacados.",
      erros,
      valores: dados,
    };
  }

  await salvar(dados);
  return { sucesso: true, mensagem: "Manifestação registrada com sucesso.", erros: {}, valores: null };
}
