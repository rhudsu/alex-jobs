import Link from "next/link";
import { Card } from "@/shared/ui/Card";

export default function CursoNaoEncontrado() {
  return (
    <Card>
      <h1>Curso não encontrado</h1>
      <p>Não existe curso com esse código no catálogo.</p>
      <p>
        <Link href="/cursos">Voltar ao catálogo</Link>
      </p>
    </Card>
  );
}
