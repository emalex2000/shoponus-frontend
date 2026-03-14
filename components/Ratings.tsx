import { FaStar, FaRegStar } from "react-icons/fa"

interface RatingProps {
  rating: number
}

export default function Rating({ rating }: RatingProps) {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map((star) =>
        star <= rating ? (
          <FaStar key={star} className="text-yellow-400" />
        ) : (
          <FaRegStar key={star} className="text-yellow-400" />
        )
      )}
    </div>
  )
}