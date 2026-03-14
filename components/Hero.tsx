import Link from "next/link"

export default function Hero() {
  return (
    <section className="bg-gray-100">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center p-10">
        
        <div>
          <h1 className="text-5xl font-bold mb-6">
            Discover Amazing Deals
          </h1>

          <p className="text-gray-600 mb-6">
            Shop the latest products at unbeatable prices.
          </p>

          <Link
            href="/shop"
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Shop Now
          </Link>
        </div>

        <div>
          <img
            src="/hero.png"
            className="rounded-xl"
          />
        </div>

      </div>
    </section>
  )
}