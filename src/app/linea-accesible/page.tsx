import type { Metadata } from "next";
import { EnConstruccion } from "@/components/EnConstruccion";

export const metadata: Metadata = { title: "Línea accesible | Nuarz" };

export default function Pagina() {
  return (
    <EnConstruccion
      titulo="Línea accesible"
      descripcion="Acá vas a encontrar el catálogo de prendas en talle único. Esta sección se está construyendo."
    />
  );
}
