import type { Metadata } from "next";
import { EnConstruccion } from "@/components/EnConstruccion";

export const metadata: Metadata = { title: "Carrito | Nuarz" };

export default function Pagina() {
  return (
    <EnConstruccion
      titulo="Carrito"
      descripcion="Todavía no hay compras online. Muy pronto vas a poder comprar desde acá."
    />
  );
}
