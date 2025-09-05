import React from "react";

const Home = () => {
  return (
    <div className="h-screen w-screen bg-[#F3E3D3] relative overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-30 bg-[#562D33]/95 backdrop-blur-sm shadow-lg">
        <div className="flex items-center justify-center gap-16 px-8 py-4">
          <a
            href="/collection"
            className="text-[#F3E3D3] text-lg font-light hover:text-[#C66286] hover:scale-105 transition-all duration-300"
          >
            Collection
          </a>
          <a
            href="/about"
            className="text-[#F3E3D3] text-lg font-light hover:text-[#C66286] hover:scale-105 transition-all duration-300"
          >
            About
          </a>

          {/* Logo centered */}
          <a href="/" className="flex items-center">
            <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
          </a>

          <a
            href="/customers"
            className="text-[#F3E3D3] text-lg font-light hover:text-[#C66286] hover:scale-105 transition-all duration-300"
          >
            Customers
          </a>
          <a
            href="/contact"
            className="text-[#F3E3D3] text-lg font-light hover:text-[#C66286] hover:scale-105 transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </nav>

      <main className="relative h-screen w-full pt-20">
        {/* Central Video with Modern Border */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="relative group">
            {/* Decorative corner elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-3 border-l-3 border-[#C66286] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-3 border-r-3 border-[#C66286] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-3 border-l-3 border-[#C66286] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-3 border-r-3 border-[#C66286] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Video with clean styling */}
            <video
              src="/hero-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="h-[70vh] w-auto max-w-4xl rounded-xl shadow-2xl border border-[#562D33]/20 group-hover:shadow-3xl transition-shadow duration-300"
            />
          </div>
        </div>

        {/* Left Side Gallery - Cleaner Layout */}
        <div className="absolute inset-0 z-10">
          {/* Top Left */}
          <div className="absolute top-[8%] left-[3%]">
            <img
              src="/1.png"
              alt="Gallery Image 1"
              className="w-44 h-52 object-cover rounded-lg shadow-lg transform rotate-6 hover:rotate-8 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>
          
          <div className="absolute top-[15%] left-[20%]">
            <img
              src="/2.png"
              alt="Gallery Image 2"
              className="w-40 h-40 object-cover rounded-full shadow-md transform -rotate-4 hover:-rotate-6 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          {/* Middle Left */}
          <div className="absolute top-[35%] left-[5%]">
            <img
              src="/3.png"
              alt="Gallery Image 3"
              className="w-48 h-36 object-cover rounded-lg shadow-lg transform rotate-3 hover:rotate-5 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          <div className="absolute top-[50%] left-[18%]">
            <img
              src="/4.png"
              alt="Gallery Image 4"
              className="w-36 h-48 object-cover rounded-lg shadow-md transform -rotate-8 hover:-rotate-10 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          {/* Bottom Left */}
          <div className="absolute top-[72%] left-[8%]">
            <img
              src="/5.png"
              alt="Gallery Image 5"
              className="w-52 h-40 object-cover rounded-lg shadow-lg transform rotate-5 hover:rotate-7 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          <div className="absolute top-[78%] left-[25%]">
            <img
              src="/11.png"
              alt="Gallery Image 11"
              className="w-36 h-36 object-cover rounded-full shadow-md transform -rotate-4 hover:-rotate-6 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>
        </div>

        {/* Right Side Gallery - Cleaner Layout */}
        <div className="absolute inset-0 z-10">
          <div className="absolute top-[10%] right-[4%]">
            <img
              src="/6.png"
              alt="Gallery Image 6"
              className="w-52 h-44 object-cover rounded-lg shadow-lg transform -rotate-4 hover:-rotate-6 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          <div className="absolute top-[6%] right-[24%]">
            <img
              src="/7.png"
              alt="Gallery Image 7"
              className="w-38 h-50 object-cover rounded-lg shadow-md transform rotate-8 hover:rotate-10 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          {/* Middle Right */}
          <div className="absolute top-[38%] right-[6%]">
            <img
              src="/8.png"
              alt="Gallery Image 8"
              className="w-46 h-38 object-cover rounded-lg shadow-lg transform rotate-4 hover:rotate-6 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          <div className="absolute top-[32%] right-[22%]">
            <img
              src="/9.png"
              alt="Gallery Image 9"
              className="w-42 h-42 object-cover rounded-full shadow-md transform -rotate-6 hover:-rotate-8 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>

          {/* Bottom Right */}
          <div className="absolute top-[65%] right-[10%]">
            <img
              src="/10.png"
              alt="Gallery Image 10"
              className="w-50 h-42 object-cover rounded-lg shadow-lg transform -rotate-3 hover:-rotate-5 hover:scale-105 opacity-80 hover:opacity-100 transition-all duration-300"
            />
          </div>
        </div>

        {/* Color Palette Indicator - Enhanced */}
        <div className="absolute bottom-8 left-8 z-20">
          <div className="flex space-x-3 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg">
            <div className="w-5 h-5 bg-[#C66286] rounded-full shadow-sm hover:scale-125 transition-transform duration-200 cursor-pointer"></div>
            <div className="w-5 h-5 bg-[#562D33] rounded-full shadow-sm hover:scale-125 transition-transform duration-200 cursor-pointer"></div>
            <div className="w-5 h-5 bg-[#F3E3D3] rounded-full shadow-sm border border-gray-300 hover:scale-125 transition-transform duration-200 cursor-pointer"></div>
            <div className="w-5 h-5 bg-gray-800 rounded-full shadow-sm hover:scale-125 transition-transform duration-200 cursor-pointer"></div>
          </div>
        </div>

        {/* Subtle background pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.02]">
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #562D33 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
      </main>
    </div>
  );
};

export default Home;