// import React from "react";

// export default function Newsletter() {
//   return (
//     <div className="bg-[#2699fb] p-6">
//       <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
//         <div className="text-center md:text-left">
//           <h1 className="text-2xl md:text-4xl font-bold text-white">
//             Want to learn latest I.T skills?
//           </h1>
//           <p className="text-white mt-2">
//             Sign up to our newsletter and stay up to date.
//           </p>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-3">
//           <input
//             type="text"
//             placeholder="Enter your email"
//             className=" bg-white p-3 w-full sm:w-[300px] rounded text-black outline-none border-2"
//           />
//           <button className="bg-black text-white px-6 py-3 rounded hover:bg-blue-800 transition duration-300">
//             Get Started
//           </button>
//           <br />
//           <p className="text-white">
//             We care about the protection of your data. Read our <br /> <a href="" className="text-black">Privacy Policy</a> 
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";

export default function Newsletter() {
  return (
    <div className="bg-[#2699fb] p-6">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Text Section */}
        <div className="text-center md:text-left">
          <h1 className="text-2xl md:text-4xl font-bold text-white">
            Want to learn latest I.T skills?
          </h1>
          <p className="text-white mt-2">
            Sign up to our newsletter and stay up to date.
          </p>
        </div>

        {/* Right Form Section */}
        <div className="flex flex-col items-center md:items-start gap-3 w-full md:w-auto">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
            <input
              type="text"
              placeholder="Enter your email"
              className="bg-white p-3 w-full sm:w-[300px] rounded text-black outline-none border-2"
            />
            <button className="bg-black text-white px-6 py-3 rounded hover:bg-blue-800 transition duration-300">
              Get Started
            </button>
          </div>
          
          {/* Privacy Text */}
          <p className="text-white text-sm text-center md:text-left">
            We care about the protection of your data. Read our{" "}
            <a href="#" className="text-black underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
