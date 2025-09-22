import React from "react";
import Link from "next/link";
const LandingPage = () => {
  return (
    <div className="min-h-screen relative">
      {/* Background Image with See-Through Black Layer */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        style={{
          backgroundImage: "url('/ucp.jpg')", // Path to the image in the public folder
          backgroundSize: "cover",
          backgroundPosition: "center",
          // backgroundImage: "/ucp.jpg",
          // backgroundSize: "cover",
          // backgroundPosition: "center",
        }}
      ></div>

      {/* Content Section */}
      <div className="relative z-10 text-white">
        {/* Header Section */}

        {/* Main Section */}
        <main className="container mx-auto px-4 md:px-0 flex flex-col md:flex-row items-center justify-between">
          {/* Problem & Solution Overview */}
        
          <div className="p-6 bg-black bg-opacity-70  px-16 rounded-lg md:w-1/2">
            <h1 className="text-4xl font-bold">
              Smart Hire{" "}
              <span className="text-blue-500">Simplifies Hiring</span>
            </h1>
            <p>

            </p>

            {/* Sign Up and Login Buttons */}
            <div className="mt-6 space-x-4">
                <Link href={"/signup"}>
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg">
                Sign Up
              </button>
                </Link>
                <Link href={"/log_in"}>
              <button className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg">
                Login
              </button>
                </Link>
            </div>
          </div>

          {/* Square Image on Right */}
          <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
            <img
              src="https://via.placeholder.com/400x400"
              alt="Dashboard Overview"
              className="rounded-lg"
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default LandingPage;