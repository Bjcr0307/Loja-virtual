import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { Navbar } from "@/components/Navbar"
import { ProductCard } from "@/components/ProductCard"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-black">

      <Navbar />

      <Hero />

      <section className="grid gap-6 px-8 pb-20 md:grid-cols-3">

        <ProductCard
          title="Hoodie Essential"
          description="Conforto premium minimalista."
          price="R$ 299"
        />

        <ProductCard
          title="Jacket Streetwear"
          description="Design urbano futurista."
          price="R$ 499"
        />

        <ProductCard
          title="Oversized Tee"
          description="Estilo oversized moderno."
          price="R$ 199"
        />

      </section>

      <Footer />

    </main>
  )
}