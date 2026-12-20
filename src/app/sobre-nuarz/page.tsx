import type { Metadata } from "next";
import { EnConstruccion } from "@/components/EnConstruccion";

export const metadata: Metadata = { title: "Sobre Nuarz | Nuarz" };

export default function Pagina() {
  return (
    <EnConstruccion
      titulo="Sobre Nuarz"
      descripcion="Acá vas a conocer a Néstor y la historia de la marca. Esta sección se está construyendo."
    />
  );
}
