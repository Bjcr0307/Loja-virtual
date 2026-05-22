export function Navbar() {
  return (
    <header className="flex items-center justify-between border-b px-8 py-4">
      
      <h1 className="text-2xl font-black tracking-wide">
        DRIPSTORE
      </h1>

      <nav className="hidden gap-6 md:flex">
        <a href="#" className="transition hover:text-gray-500">
          Masculino
        </a>

        <a href="#" className="transition hover:text-gray-500">
          Feminino
        </a>

        <a href="#" className="transition hover:text-gray-500">
          Coleções
        </a>

        <a href="#" className="transition hover:text-gray-500">
          Promoções
        </a>
      </nav>

      <button className="rounded-full bg-black px-5 py-2 text-white transition hover:opacity-80">
        Carrinho
      </button>

    </header>
  )
}