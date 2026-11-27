const cursos = [
  {
    id: "1",
    titulo: "Sistemas Web",
    cargaHoraria: 80,
    ementa:
      "Arquitetura cliente-servidor, protocolo HTTP, HTML semântico, CSS responsivo, JavaScript no navegador e construção de aplicações web com frameworks modernos.",
    preRequisitos: ["Lógica de Programação", "Algoritmos e Estruturas de Dados"],
  },
  {
    id: "2",
    titulo: "Banco de Dados",
    cargaHoraria: 80,
    ementa:
      "Modelagem conceitual e lógica, modelo relacional, normalização, linguagem SQL, transações e noções de bancos não relacionais.",
    preRequisitos: ["Lógica de Programação"],
  },
  {
    id: "3",
    titulo: "Engenharia de Software",
    cargaHoraria: 60,
    ementa:
      "Processos de desenvolvimento, requisitos, modelagem UML, metodologias ágeis, testes de software e gestão de configuração.",
    preRequisitos: ["Programação Orientada a Objetos", "Banco de Dados"],
  },
];

export function listarCursos() {
  return cursos.map(({ id, titulo }) => ({ id, titulo }));
}

export function buscarCursoPorId(id) {
  return cursos.find((curso) => curso.id === String(id)) ?? null;
}
