import React from 'react'
import ProductList from './ProductList'

export const Product = () => {
  return (
    <div className="bg-gray-50 py-12">
      <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">
        Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 max-w-7xl mx-auto">
        {ProductList.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col"
          >
            {/* Image */}
            <div className="w-full h-48 flex items-center justify-center overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full object-contain"
              />
            </div>

            {/* Content */}
            <div className="mt-4 flex-1">
              <h3 className="text-lg font-semibold text-gray-800 truncate">
                {product.name}
              </h3>
              <p className="text-blue-600 font-bold mt-2">
                ${product.price}
              </p>
            </div>

            {/* Button */}
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
