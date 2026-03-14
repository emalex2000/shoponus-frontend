import { ReactNode } from "react"

export interface Product {
  stock: ReactNode
  description: string
  id: number
  name: string
  price: number
  image: string
  rating: number
  review_count: number
  slug: string
}