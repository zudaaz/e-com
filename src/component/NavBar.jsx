import React from 'react'
import { Link } from 'react-router-dom'
import { FaCartShopping } from "react-icons/fa6";

const NavBar = () => {
  return (
    <nav className="w-full bg-white shadow-md px-8 py-4">
      <div className="flex justify-around items-center">

        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* <img src="" alt="logo" className="w-8 h-8" /> */}
          <h1 className="text-xl font-bold text-blue-600">LOGO</h1>
        </div>

        {/* Links */}
        <ul className="flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-blue-600 transition">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-blue-600 transition">
            <Link to="/shop">Shop</Link>
          </li>
          <li className="hover:text-blue-600 transition">
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>

        {/* Cart & Button */}
        <div className="flex items-center gap-4">
          <FaCartShopping className="text-xl text-gray-700 hover:text-blue-600 cursor-pointer" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Register
          </button>
        </div>

      </div>
    </nav>
  )
}

export default NavBar
