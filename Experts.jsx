
import React from "react";
import laptop from "../src/laptop.jpg";

export default function Experts() {
  return (
    <div className="max-w-[1240px] mx-auto my-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center px-4">
      {/* Left Section - Image */}
      <div className="flex justify-center">
        <img src={laptop} alt="Laptop" className="w-full max-w-[500px] rounded-lg shadow-md" />
      </div>

      {/* Right Section - Content */}
      <div className="text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-600">LEARN FROM EXPERTS</h1>
        <p className="mt-4 text-gray-700">
          Gain knowledge from experienced professionals in the industry. Learn web development,
          UI/UX, cloud computing, and much more with practical hands-on training.
        </p>
        <button className="mt-6 bg-black text-white px-6 py-2 rounded hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
    </div>
  );
}
