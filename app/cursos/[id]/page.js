import { notFound } from "next/navigation";
import { buscarCursoPorId, listarCursos } from "@/features/cursos/data/cursosRepository";
import { DetalheCurso } from "@/features/cursos/ui/DetalheCurso";

export function generateStaticParams() {
  return listarCursos().map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const curso = buscarCursoPorId(id);
  return { title: curso ? `${curso.titulo} | Catálogo de Cursos` : "Curso não encontrado" };
}

export default async function CursoPage({ params }) {
  const { id } = await params;
  const curso = buscarCursoPorId(id);

  if (!curso) {
    notFound();
  }

  return <DetalheCurso curso={curso} />;
}
