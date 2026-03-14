export default function Footer() {
  return (
    <footer className="bg-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h3 className="font-bold mb-3">Shoprus</h3>
          <p className="text-gray-600">
            Your trusted online shopping destination.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-600">
            <li>Shop</li>
            <li>Categories</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Newsletter</h4>
          <input
            placeholder="Enter your email"
            className="border p-2 w-full rounded"
          />
        </div>

      </div>
    </footer>
  )
}