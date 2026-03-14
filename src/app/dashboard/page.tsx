import Link from "next/link"
import Categories from "../../../components/Categories"
import Footer from "../../../components/Footer"
import { cookies } from "next/headers"
import NavigationBar from "../../../components/navbar-one"

import Product from "../../../components/Product"



async function getProducts() {

  try {

    const res = await fetch(
      "http://localhost:8000/api/store/product_list/",
      {
        cache: "no-store"
      }
    )

    console.log("PRODUCT RESPONSE STATUS:", res.status)

    if (!res.ok) {
      console.log("Product fetch failed")
      return []
    }

    const data = await res.json()

    console.log("PRODUCT DATA:", data)

    return data

  } catch (error) {

    console.log("PRODUCT FETCH ERROR:", error)

    return []
  }
}



async function getUser() {

  try {

    const cookieStore = cookies()

    const res = await fetch(
      "http://localhost:8000/api/auth/user/",
      {
        headers: {
          Cookie: cookieStore.toString()
        },
        cache: "no-store"
      }
    )

    console.log("USER RESPONSE STATUS:", res.status)

    if (!res.ok) {
      console.log("User not authenticated")
      return null
    }

    const data = await res.json()

    console.log("AUTH USER:", data)

    return data

  } catch (error) {

    console.log("USER FETCH ERROR:", error)

    return null
  }
}



export default async function Dashboard() {

  const products = await getProducts()
  const user = await getUser()

  const name = user?.username || "Shopper"

  const hour = new Date().getHours()

  let greeting = "Welcome"

  if (hour < 12) greeting = "Good Morning"
  else if (hour < 18) greeting = "Good Afternoon"
  else greeting = "Good Evening"

  return (
    <div className="min-h-screen bg-white flex flex-col">

      <NavigationBar user={user}/>

      {/* Greeting Section */}
      <div className="max-w-7xl mx-auto w-full px-6 mt-10">

        <h2 className="text-3xl font-semibold">
          {greeting}, <span className="text-blue-600">{name}</span> 👋
        </h2>

        <p className="text-gray-500 mt-1">
          Discover amazing products curated just for you.
        </p>

      </div>


      {/* Categories */}
      <Categories/>

      {/* Products */}
      <div className="max-w-7xl mx-auto w-full px-6 mt-8">
        <Product />
        <div className="flex flex-row justify-center mt-3">
          <div className="w-[270px] h-[41px] bg-red-400 text-white flex flex-row justify-center items-center">
            <a href="products/">View All products</a>
          </div>
        </div>
      </div>

      <Footer />

    </div>
  )
}