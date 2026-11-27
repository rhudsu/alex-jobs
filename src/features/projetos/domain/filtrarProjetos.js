function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export function filtrarProjetos(projetos, { busca = "", area = "" } = {}) {
  const termo = normalizar(busca);

  return projetos.filter(
    (projeto) => (!area || projeto.area === area) && (!termo || normalizar(projeto.nome).includes(termo)),
  );
}
