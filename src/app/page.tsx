import Link from "next/link";
import { Destello } from "@/components/Destello";

// Portada de Nuarz (etapa 2).
// Las fotos de las piezas se suman cuando estén disponibles; mientras tanto
// los espacios de imagen muestran una superficie "látex".

const boton =
  "inline-flex w-fit items-center rounded-full px-6 py-3 text-sm font-medium transition-colors";

export default function Portada() {
  return (
    <main className="flex-1">
      {/* Portada: el logo en látex negro, iluminado por el cuásar */}
      <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-24 text-center">
        <div
          aria-hidden="true"
          className="cuasar pointer-events-none absolute left-1/2 top-[46%] h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-nuarz/30 blur-[90px] md:h-[38rem] md:w-[38rem] md:blur-[130px]"
        />
        <Destello className="absolute left-[10%] top-[22%] h-4 w-4 text-nuarz md:left-[18%]" />
        <Destello className="absolute right-[12%] top-[30%] h-2.5 w-2.5 text-blanco/60 md:right-[20%]" />
        <Destello className="absolute bottom-[24%] left-[20%] h-3 w-3 text-blanco/40" />
        <Destello className="absolute bottom-[30%] right-[16%] h-5 w-5 text-nuarz md:right-[24%]" />

        <h1 className="relative">
          <span className="latex-texto block font-display text-[20vw] font-black leading-[0.85] tracking-[-0.04em] md:text-[13rem]">
            NUARZ
          </span>
          <span className="sr-only">: indumentaria hecha a mano en Buenos Aires</span>
        </h1>

        <p className="relative mt-8 max-w-xs text-lg text-blanco/85 sm:max-w-md sm:text-xl">
          Una oscuridad que brilla.
        </p>

        <div className="relative mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link href="/piezas-unicas" className={`${boton} bg-nuarz text-noir hover:bg-blanco`}>
            Ver piezas únicas
          </Link>
          <Link
            href="/linea-accesible"
            className={`${boton} border border-blanco/25 text-blanco hover:border-nuarz hover:text-nuarz`}
          >
            Ver línea accesible
          </Link>
        </div>
      </section>

      {/* Piezas únicas: la línea principal */}
      <section className="border-t border-blanco/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-28">
          <div className="latex-superficie relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Destello className="absolute right-6 top-6 h-5 w-5 text-nuarz" />
            <p className="absolute bottom-5 left-6 text-xs text-humo">Foto de la pieza próximamente</p>
          </div>
          <div>
            <h2 className="font-display text-4xl font-black leading-[1.05] text-blanco md:text-6xl">
              Piezas únicas
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-blanco/80">
              Cada pieza existe una sola vez. En su página vas a ver cómo se hizo, desde el primer
              corte hasta la última cadena.
            </p>
            <Link href="/piezas-unicas" className={`${boton} mt-8 bg-nuarz text-noir hover:bg-blanco`}>
              Ver piezas únicas
            </Link>
          </div>
        </div>
      </section>

      {/* Línea accesible */}
      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-6 rounded-[2rem] border border-blanco/15 p-8 md:flex-row md:items-end md:justify-between md:p-12">
          <div>
            <h2 className="font-display text-3xl font-black text-blanco md:text-4xl">Línea accesible</h2>
            <p className="mt-4 max-w-md text-blanco/80">
              Prendas Nuarz para usar todos los días, en talle único.
            </p>
          </div>
          <Link
            href="/linea-accesible"
            className={`${boton} border border-blanco/25 text-blanco hover:border-nuarz hover:text-nuarz`}
          >
            Ver la línea
          </Link>
        </div>
      </section>

      {/* Archivo y encargos */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <h2 className="max-w-2xl font-display text-3xl font-black leading-tight text-blanco md:text-5xl">
          ¿Te gustó una pieza que ya se vendió?
        </h2>
        <p className="mt-6 max-w-lg text-lg text-blanco/80">
          En el Archivo están todas las piezas vendidas. Desde cada una podés pedir un encargo
          inspirado en ella.
        </p>
        <Link
          href="/archivo"
          className={`${boton} mt-8 border border-nuarz text-nuarz hover:bg-nuarz hover:text-noir`}
        >
          Ir al Archivo
        </Link>
      </section>

      {/* Sobre Nuarz */}
      <section className="border-t border-blanco/10">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <p className="max-w-3xl font-display text-2xl font-bold leading-snug text-blanco md:text-4xl">
            Nuarz junta la N de Néstor, el noir de la oscuridad y el brillo de un cuásar.
          </p>
          <Link href="/sobre-nuarz" className="mt-8 inline-block text-nuarz underline-offset-4 hover:underline">
            Conocé la historia
          </Link>
        </div>
      </section>
    </main>
  );
}
