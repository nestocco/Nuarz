import Link from "next/link";
import { secciones } from "@/lib/navegacion";

export function Pie() {
  return (
    <footer className="border-t border-blanco/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl font-black text-blanco">NUARZ</p>
          <p className="mt-2 text-sm text-humo">
            Indumentaria hecha a mano en Buenos Aires.
          </p>
        </div>

        <nav aria-label="Secciones" className="flex flex-col gap-2 text-sm">
          {secciones.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="w-fit text-blanco/75 hover:text-nuarz"
            >
              {s.nombre}
            </Link>
          ))}
        </nav>

        {/* Los enlaces a Instagram y WhatsApp se suman cuando estén los datos. */}
        <div className="text-sm text-humo">
          <p>Envíos por correo a todo el país.</p>
          <p className="mt-1">Retiro en persona, a coordinar por WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
