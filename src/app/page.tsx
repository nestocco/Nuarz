// Portada provisoria (etapa 1). Se reemplaza por la portada pop en la etapa 2.

function Destello({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {/* Brillo de fondo */}
      <div
        aria-hidden="true"
        className="cuasar pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-nuarz/25 blur-[110px] md:h-[40rem] md:w-[40rem]"
      />

      <Destello className="absolute left-[12%] top-[18%] h-4 w-4 text-nuarz" />
      <Destello className="absolute right-[14%] top-[30%] h-2.5 w-2.5 text-blanco/70" />
      <Destello className="absolute bottom-[20%] left-[22%] h-3 w-3 text-blanco/50" />
      <Destello className="absolute bottom-[26%] right-[18%] h-5 w-5 text-nuarz" />

      <div className="relative flex flex-col items-center gap-6">
        <h1 className="font-display text-6xl font-black tracking-tight text-blanco sm:text-8xl md:text-9xl">
          NUAR<span className="text-nuarz">Z</span>
        </h1>

        <p className="max-w-xs text-lg text-blanco/80 sm:max-w-md sm:text-xl">
          Una oscuridad que brilla.
        </p>

        <span className="mt-4 rounded-full border border-nuarz/60 px-5 py-2 font-display text-xs font-medium uppercase tracking-[0.3em] text-nuarz">
          Próximamente
        </span>
      </div>

      <footer className="absolute bottom-6 text-xs uppercase tracking-[0.25em] text-humo">
        Buenos Aires
      </footer>
    </main>
  );
}
