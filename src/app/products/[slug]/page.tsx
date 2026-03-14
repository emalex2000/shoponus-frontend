"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Product } from "../../../../types/Products"

export default function ProductDetailPage() {

  const params = useParams()
  const slug = params.slug

  const [product, setProduct] = useState<Product | null>(null)

  useEffect(() => {

    fetch(`http://127.0.0.1:8000/api/store/product/${slug}/`)
      .then(res => res.json())
      .then(data => setProduct(data))

  }, [slug])


  if (!product) {
    return <p className="p-10">Loading product...</p>
  }

  return (

    <div className="max-w-6xl mx-auto p-10 grid grid-cols-2 gap-10">

      {/* Product Image */}
      <div>
        <img
          src={`http://127.0.0.1:8000${product.image}`}
          alt={product.name}
          className="w-full rounded-lg"
        />
      </div>

      {/* Product Info */}
      <div>

        <h1 className="text-3xl font-bold">
          {product.name}
        </h1>

        <p className="text-gray-500 mt-4">
          {product.description}
        </p>

        <p className="text-2xl text-red-500 mt-6">
          ${product.price}
        </p>

        <p className="text-sm text-gray-400 mt-2">
          Stock: {product.stock}
        </p>

        <button className="mt-6 bg-red-500 text-white px-6 py-3 rounded">
          Add to Cart
        </button>

      </div>

    </div>

  )
}