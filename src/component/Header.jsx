import React from "react";
import Slider from "react-slick";

const Header = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="max-w-7xl mx-auto mt-10 mb-10">
      <Slider {...settings}>

        {/* ================= Slide 1 : Laptop ================= */}
        <div>
          <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 bg-white">
            
            {/* Text */}
            <div className="md:w-1/2 space-y-5">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Powerful <br />
                <span className="text-blue-600">Laptop Collection</span>
              </h1>

              <p className="text-gray-600 text-lg max-w-md">
                High-performance laptops for work, gaming, and creativity.
              </p>

              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Shop Now →
              </button>
            </div>

            {/* Image */}
            <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
              <img
                src="https://e-commerce-omega-dusky-66.vercel.app/laptop.png"
                alt="Laptop"
                className="w-[420px] md:w-[500px] object-contain"
              />
            </div>
          </div>
        </div>

        {/* ================= Slide 2 : iPhone ================= */}
        <div>
          <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 bg-white">
            
            {/* Text */}
            <div className="md:w-1/2 space-y-5">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Smart & Modern <br />
                <span className="text-blue-600">iPhone Collection</span>
              </h1>

              <p className="text-gray-600 text-lg max-w-md">
                Experience powerful performance with the latest smartphones.
              </p>

              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Shop Now →
              </button>
            </div>

            {/* Image */}
            <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
              <img
                src="https://e-commerce-omega-dusky-66.vercel.app/iphone.png"
                alt="iPhone"
                className="w-[420px] md:w-[500px] object-contain"
              />
            </div>
          </div>
        </div>

        {/* ================= Slide 3 : Desktop ================= */}
        <div>
          <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 bg-white">
            
            {/* Text */}
            <div className="md:w-1/2 space-y-5">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Ultimate <br />
                <span className="text-blue-600">Desktop Setup</span>
              </h1>

              <p className="text-gray-600 text-lg max-w-md">
                Reliable desktop computers for office, business, and home use.
              </p>

              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Shop Now →
              </button>
            </div>

            {/* Image */}
            <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
              <img
                src="https://e-commerce-omega-dusky-66.vercel.app/desktop.png"
                alt="Desktop"
                className="w-[420px] md:w-[500px] object-contain"
              />
            </div>
          </div>
        </div>

      </Slider>
    </div>
  );
};

export default Header;
