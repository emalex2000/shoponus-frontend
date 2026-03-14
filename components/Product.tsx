"use client"

import { useEffect, useState } from "react"
import ProductCard from "./-ProductCard"
import { Product } from "../types/Products"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

 interface ProductProps {
  products: any
}

export default function Products() {

  const [products, setProducts] = useState<Product[]>([])
  const searchParams = useSearchParams()

  const category = searchParams.get("category")

  useEffect(() => {

    let url = "http://127.0.0.1:8000/api/store/product_list/"

    if(category){
      url += `?category=${category}`
    }

    fetch(url)
      .then(res => res.json())
      .then((data: Product[]) => setProducts(data))

  }, [category])

  return (

    <div className="grid grid-cols-4 gap-8">

      {products.map((product) => (
        <Link
          key={product.id}
          href={`/products/${product.slug}`}
        >
          <ProductCard product={product} />
        </Link>
      ))}

    </div>

  )
}