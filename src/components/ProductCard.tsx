type ProductCardProps = {
  title: string
  description: string
  price: string
}

export function ProductCard({
  title,
  description,
  price,
}: ProductCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        <div className="h-96 bg-gradient-to-br from-gray-100 to-gray-300 transition duration-500 group-hover:scale-105"></div>

        <span className="absolute left-4 top-4 rounded-full bg-black px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          Novo
        </span>

      </div>

      {/* CONTENT */}
      <div className="p-6">

        <div className="mb-3 flex items-center justify-between">

          <h3 className="text-xl font-bold">
            {title}
          </h3>

          <span className="text-lg font-black">
            {price}
          </span>

        </div>

        <p className="text-sm leading-relaxed text-gray-500">
          {description}
        </p>

        <button className="mt-6 w-full rounded-full bg-black py-4 font-semibold text-white transition duration-300 hover:bg-gray-800">
          Adicionar ao carrinho
        </button>

      </div>

    </div>
  )
}