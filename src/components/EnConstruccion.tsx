import Link from "next/link";
import { Destello } from "./Destello";

// Página provisoria para las secciones que todavía no se construyeron.
export function EnConstruccion({
  titulo,
  descripcion,
}: {
  titulo: string;
  descripcion: string;
}) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-20 pt-32 md:px-8">
      <Destello className="h-6 w-6 text-nuarz" />
      <h1 className="mt-6 max-w-3xl font-display text-4xl font-black leading-[1.05] text-blanco md:text-6xl">
        {titulo}
      </h1>
      <p className="mt-5 max-w-md text-lg text-blanco/75">{descripcion}</p>
      <Link
        href="/"
        className="mt-10 w-fit rounded-full border border-blanco/25 px-5 py-2.5 text-sm text-blanco hover:border-nuarz hover:text-nuarz"
      >
        Volver a la portada
      </Link>
    </main>
  );
}
