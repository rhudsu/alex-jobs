import "server-only";

const comunicadosInternos = [
  {
    id: "c1",
    titulo: "Calendário de provas do 2º semestre",
    conteudo: "As avaliações finais acontecem entre 7 e 18 de dezembro. Consulte o coordenador do seu curso.",
    setor: "Coordenação do TADS",
    publicadoEm: "2026-11-20",
  },
  {
    id: "c2",
    titulo: "Manutenção do laboratório 3",
    conteudo: "O laboratório 3 ficará fechado no dia 2 de dezembro para troca de equipamentos.",
    setor: "Diretoria de Ensino",
    publicadoEm: "2026-11-18",
  },
  {
    id: "c3",
    titulo: "Rematrícula 2027/1",
    conteudo: "A rematrícula on-line abre em 5 de janeiro. Mantenha seus dados atualizados no sistema acadêmico.",
    setor: "Secretaria Acadêmica",
    publicadoEm: "2026-11-15",
  },
];

export async function listarComunicadosInternos() {
  return comunicadosInternos.map((comunicado) => ({ ...comunicado }));
}
