"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/shared/ui/Button";

export function BotaoEnviar() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Registrando manifestação..." : "Enviar manifestação"}
    </Button>
  );
}
