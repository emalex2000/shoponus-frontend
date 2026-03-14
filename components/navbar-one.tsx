import { FiHeart, FiSearch, FiShoppingCart } from "react-icons/fi"

interface User {
  username: string
}

interface Props {
  user: User | null
}

export default function NavigationBar({ user }: Props) {

  return (
    <div className="flex flex-row justify-between px-10 border-b mb-4 mt-5 items-center">

      {/* Logo */}
      <div className="font-bold text-xl">
        Shoprus
      </div>

      {/* Navigation Links */}
      <div className="flex flex-row gap-6">
        <a href="/dashboard">Home</a>
        <a href="#">Contact</a>
        <a href="#">About</a>

        {!user ? (
          <>
            <a href="/signup">Signup</a>
            <a href="/login">Login</a>
          </>
        ) : (
          <a href="/logout">Logout</a>
        )}

      </div>

      {/* Search + Icons */}
<div className="flex flex-row gap-3 items-center">

      {/* Search */}
        <div className="relative">

          <FiSearch
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            placeholder="What are you looking for?"
            className="focus:outline-none bg-gray-100 pl-10 pr-3 py-2 rounded-md"
          />

        </div>

        <FiHeart size={22} className="cursor-pointer hover:text-red-500" />
        <FiShoppingCart size={22} className="cursor-pointer hover:text-red-500" />

      </div>

    </div>
  )
}