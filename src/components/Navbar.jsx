import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-center mt-4">
      <div className="flex items-center gap-6 px-8 py-2 bg-[#562D33] rounded-full shadow-md">
        <Link
          to="/collection"
          className="text-[#F3E3D3] text-sm font-light hover:underline"
        >
          Collection
        </Link>
        <Link
          to="/about"
          className="text-[#F3E3D3] text-sm font-light hover:underline"
        >
          About
        </Link>

        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
        </Link>

        <Link
          to="/customers"
          className="text-[#F3E3D3] text-sm font-light hover:underline"
        >
          Customers
        </Link>
        <Link
          to="/contact"
          className="text-[#F3E3D3] text-sm font-light hover:underline"
        >
          Contact
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
