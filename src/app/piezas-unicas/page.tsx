import type { Metadata } from "next";
import { EnConstruccion } from "@/components/EnConstruccion";

export const metadata: Metadata = { title: "Piezas únicas | Nuarz" };

export default function Pagina() {
  return (
    <EnConstruccion
      titulo="Piezas únicas"
      descripcion="Acá vas a encontrar cada pieza con la historia de cómo se hizo. Esta sección se está construyendo."
    />
  );
}
