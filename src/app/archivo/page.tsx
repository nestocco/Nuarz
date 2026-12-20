import type { Metadata } from "next";
import { EnConstruccion } from "@/components/EnConstruccion";

export const metadata: Metadata = { title: "Archivo | Nuarz" };

export default function Pagina() {
  return (
    <EnConstruccion
      titulo="Archivo"
      descripcion="Acá vas a encontrar las piezas ya vendidas y vas a poder pedir un encargo inspirado en ellas. Esta sección se está construyendo."
    />
  );
}
