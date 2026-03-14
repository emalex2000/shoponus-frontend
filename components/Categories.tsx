"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { FiArrowLeft, FiArrowRight } from "react-icons/fi"

type Category = {
  id: number
  name: string
  image: string
  slug: string
}

export default function Categories(){

  const [categories, setCategories] = useState<Category[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(()=>{

    fetch("http://127.0.0.1:8000/api/store/category_list")
      .then(res => res.json())
      .then(data => setCategories(data))

  },[])

  

  const scrollLeft = () =>{
    scrollRef.current?.scrollBy({left:-300, behavior:"smooth"})
  }

  const scrollRight = () =>{
    scrollRef.current?.scrollBy({left:300, behavior:"smooth"})
  }

  return(

    <div className="bg-gray-100 py-16 px-10">

      {/* Top Section */}
      <div className="flex justify-between items-center mb-10">

        <div>

          <div className="flex items-center gap-2 text-red-500 text-sm font-medium">
            <span className="w-2 h-6 bg-red-500 rounded-sm"></span>
            Categories
          </div>

          <h2 className="text-3xl font-semibold mt-2">
            Browse By Category
          </h2>

        </div>

        <div className="flex gap-3">

          <button
            onClick={scrollLeft}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow"
          >
            <FiArrowLeft/>
          </button>

          <button
            onClick={scrollRight}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow"
          >
            <FiArrowRight/>
          </button>

        </div>

      </div>


      {/* Categories Slider */}

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
      >

        {categories.map((category)=>(
          
          <Link
            key={category.id}
            href={`/store?category=${category.slug}`}
            className="group flex-shrink-0"
          >

            <div className="w-[160px] h-[130px] border rounded-md flex flex-col items-center justify-center bg-white hover:border-red-500 transition">

              <div className="w-10 h-10 mb-3">

                {/* background image */}
                <img
                  src={`http://127.0.0.1:8000${category.image}`}
                  alt={category.name}
                  className="w-full h-full object-contain"
                />

              </div>

              <p className="text-sm group-hover:text-red-500">
                {category.name}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </div>

  )
}