import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './component/NavBar'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Home from './component/Home';

const App = () => {
  return (
    <div>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/shop" element={<div>Shop Page</div>} />
        <Route path="/contact" element={<div>Contact Us Page</div>} />

      </Routes>
        {/* Define your routes here */}
    

    </div>
  )
}

export default App