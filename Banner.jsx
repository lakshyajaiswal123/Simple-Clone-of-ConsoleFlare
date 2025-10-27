
import React from "react";
import { ReactTyped } from "react-typed";

function Banner() {
  return (
    <div className="bg-[#2699fb] w-full py-[100px]">
      <div className="max-w-[1240px] my-[100px] mx-auto text-center font-bold">
        <div className="text-xl md:text-3xl md:p-[24px]">Learn with us</div>
        <h2 className="text-white text-3xl md:text-[80px] md:p-[24px]">
          Grow with us.
        </h2>
        <div className="text-[20px] md:text-[50px] md:p-[24px] text-white">
          Learn{" "}
          <ReactTyped
            className="pl-3"
            strings={[
              "Web Development",
              "Digital Marketing",
              "Ethical Hacking",
            ]}
            typeSpeed={40}
            backSpeed={50}
            backDelay={1000}
            loop
          />
        </div>
         <button className="mt-6 bg-black text-white px-6 py-2 rounded hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Banner;
