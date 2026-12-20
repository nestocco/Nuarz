"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { secciones } from "@/lib/navegacion";

export function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();

  // Evita que la página de fondo se desplace con el menú abierto.
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-noir/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <Link
            href="/"
            className="font-display text-lg font-black tracking-tight text-blanco"
            aria-label="Nuarz, ir a la portada"
          >
            NUARZ
          </Link>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-8 md:flex"
          >
            {secciones.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                aria-current={ruta === s.href ? "page" : undefined}
                className="text-sm text-blanco/75 transition-colors hover:text-nuarz aria-[current=page]:text-nuarz"
              >
                {s.nombre}
              </Link>
            ))}
            <Link
              href="/carrito"
              className="rounded-full border border-blanco/25 px-4 py-1.5 text-sm text-blanco transition-colors hover:border-nuarz hover:text-nuarz"
            >
              Carrito
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            className="relative z-50 rounded-full border border-blanco/25 px-4 py-1.5 text-sm text-blanco md:hidden"
          >
            {abierto ? "Cerrar" : "Menú"}
          </button>
        </div>
      </header>

      {/* Fuera del encabezado: el desenfoque del encabezado recortaría el menú */}
      <div
        id="menu-movil"
        hidden={!abierto}
        className="menu-movil fixed inset-0 z-40 bg-noir px-5 pt-24 md:hidden"
      >
        <nav aria-label="Principal" className="flex flex-col gap-2">
          {secciones.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              onClick={() => setAbierto(false)}
              aria-current={ruta === s.href ? "page" : undefined}
              className="font-display text-4xl font-bold leading-tight text-blanco aria-[current=page]:text-nuarz"
            >
              {s.nombre}
            </Link>
          ))}
          <Link
            href="/carrito"
            onClick={() => setAbierto(false)}
            className="mt-6 font-display text-2xl font-bold text-humo"
          >
            Carrito
          </Link>
        </nav>
      </div>
    </>
  );
}
