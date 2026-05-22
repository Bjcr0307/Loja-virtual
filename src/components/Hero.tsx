export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 py-32 text-center">

      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gray-500">
        Nova coleção 2026
      </p>

      <h2 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">
        Estilo moderno para quem vive o futuro.
      </h2>

      <p className="mt-6 max-w-xl text-lg text-gray-600">
        Roupas minimalistas premium.
      </p>

      <div className="mt-10 flex gap-4">

        <button className="rounded-full bg-black px-8 py-4 text-white transition hover:scale-105">
          Comprar agora
        </button>

        <button className="rounded-full border border-black px-8 py-4 transition hover:bg-black hover:text-white">
          Explorar
        </button>

      </div>

    </section>
  )
}