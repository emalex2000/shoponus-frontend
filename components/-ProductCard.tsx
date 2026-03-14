
import { Product } from "../types/Products"
import CustomButton from "./Button"
import { FiHeart } from "react-icons/fi"
import Rating from "./Ratings"

interface Props {
  product: Product
}

export default function ProductCard({ product }: Props) {

  return (
    <div className="w-[270px] hover:shadow-lg transition">

      {/* Image */}
      <div className="relative h-[250px] bg-gray-100 rounded-md">

        <img
          src={`http://localhost:8000${product.image}`}
          alt={product.name}
          className="w-full h-full object-cover rounded-md"
        />

        {/* Wishlist */}
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:text-red-500">
          <FiHeart size={20}/>
        </button>

      </div>

      {/* Info */}
      <div className="p-2">

        <div className="flex justify-between">
          <p className="text-sm">{product.name}</p>
          <p className="font-bold">${product.price}</p>
        </div>

        <div className="flex justify-between items-center mt-1">
          <Rating rating={product.rating}/>
          <p className="text-gray-500 text-sm">({product.review_count})</p>
        </div>

        <div className="mt-3">
          <CustomButton />
        </div>

      </div>

    </div>
  )
}