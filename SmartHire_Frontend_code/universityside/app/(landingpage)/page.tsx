import React from "react";
import Link from "next/link";
const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Background Image with See-Through Black Layer */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        style={{
          backgroundImage: "url('/landing.jpg')", // Path to the image in the public folder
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
            <p className="text-gray-500 mt-4">
                Smart Hire bridges the gap between universities and qualified teachers with ease. Simplify the hiring process by creating job posts, managing tests, and connecting with top talent effortlessly.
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

// smart_hire_landing.jsx

// import Link from "next/link";
// import React from "react";
// import { FaCheckCircle, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
// import { FiFacebook, FiTwitter, FiLinkedin } from "react-icons/fi";
//
// const SmartHireLanding = () => {
//   return (
//     <div className="font-sans">
//     {/* Header Section */}
//     <header className="bg-white shadow-md">
//       <div className="container mx-auto flex justify-between items-center p-4">
//         <div className="text-2xl font-bold">Smart Hire</div>
//         <nav className="flex space-x-4">
//           <a href="#home" className="text-gray-600 hover:text-blue-500">Home</a>
//           <a href="#features" className="text-gray-600 hover:text-blue-500">Features</a>
//           <a href="#about" className="text-gray-600 hover:text-blue-500">About</a>
//           <a href="#contact" className="text-gray-600 hover:text-blue-500">Contact</a>
//         </nav>
//         <div className="flex space-x-4">
//           <Link href={"/log_in"} className="bg-gray-100 text-blue-600 px-4 py-2 rounded hover:bg-gray-200">Log In</Link>
//           <Link href={"/signup"} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Sign Up</Link>
//         </div>
//       </div>
//     </header>
//
//     {/* Hero Section */}
//     <section id="home" className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-20 text-center">
//       <h1 className="text-4xl font-bold mb-4">Simplify Your Hiring Process with Smart Hire</h1>
//       <p className="text-lg mb-6">Find the perfect candidates effortlessly with our streamlined platform.</p>
//       <button className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-100">Learn More</button>
//     </section>
//
//     {/* Features Section */}
//     <section id="features" className="py-16 bg-gray-100">
//       <div className="container mx-auto text-center">
//         <h2 className="text-3xl font-bold mb-8">Features</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           <FeatureCard
//             icon={<FaCheckCircle className="text-blue-500 text-4xl" />}
//             title="Automated Candidate Selection"
//             description="Quickly identify the best candidates based on test scores."
//           />
//           <FeatureCard
//             icon={<FaCheckCircle className="text-blue-500 text-4xl" />}
//             title="Customizable Tests"
//             description="Design tailored tests to evaluate candidates effectively."
//           />
//           <FeatureCard
//             icon={<FaCheckCircle className="text-blue-500 text-4xl" />}
//             title="Easy Communication"
//             description="Message candidates and schedule interviews seamlessly."
//           />
//         </div>
//       </div>
//     </section>
//
//     {/* About Section */}
//     <section id="about" className="py-16 px-16">
//       <div className="container mx-auto flex flex-col md:flex-row items-center">
//         <div className="md:w-1/2 text-center md:text-left">
//           <h2 className="text-3xl font-bold mb-4">About Smart Hire</h2>
//           <p className="text-lg mb-4">At Smart Hire, we aim to revolutionize the hiring process by providing innovative solutions for educational institutes and organizations.</p>
//           <p className="text-lg">Our mission is to connect the right talent with the right opportunities efficiently and effectively.</p>
//         </div>
//         <div className="md:w-1/2 mt-8 md:mt-0">
//           <img src="/landing_Page.png" alt="About Smart Hire" className="w-full rounded" />
//         </div>
//       </div>
//     </section>
//
//     {/* Testimonials Section */}
//     <section className="py-16 bg-gray-100">
//       <div className="container mx-auto text-center">
//         <h2 className="text-3xl font-bold mb-8">What Our Clients Say</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           <TestimonialCard
//             name="John Doe"
//             title="HR Manager"
//             photo="/client1.jpg"
//             quote="Smart Hire has transformed how we find and evaluate candidates. Highly recommended!"
//           />
//           <TestimonialCard
//             name="Jane Smith"
//             title="Principal"
//             photo="/client2.jpg"
//             quote="Thanks to Smart Hire, we found the perfect teachers for our institute in record time."
//           />
//         </div>
//       </div>
//     </section>
//
//     {/* Contact Section */}
//     <section id="contact" className="py-16">
//       <div className="container mx-auto">
//         <h2 className="text-3xl font-bold text-center mb-8">Contact Us</h2>
//         <form className="max-w-lg mx-auto">
//           <div className="mb-4">
//             <label className="block text-gray-700 font-semibold mb-2">Name</label>
//             <input type="text" className="w-full px-4 py-2 border rounded" />
//           </div>
//           <div className="mb-4">
//             <label className="block text-gray-700 font-semibold mb-2">Email</label>
//             <input type="email" className="w-full px-4 py-2 border rounded" />
//           </div>
//           <div className="mb-4">
//             <label className="block text-gray-700 font-semibold mb-2">Message</label>
//             <textarea className="w-full px-4 py-2 border rounded"></textarea>
//           </div>
//           <button className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">Submit</button>
//         </form>
//       </div>
//     </section>
//
//     {/* Footer Section */}
//     <footer className="bg-gray-800 text-white py-6">
//       <div className="container mx-auto text-center">
//         <div className="mb-4">
//           <a href="#" className="inline-block mx-2"><FiFacebook size={24} /></a>
//           <a href="#" className="inline-block mx-2"><FiTwitter size={24} /></a>
//           <a href="#" className="inline-block mx-2"><FiLinkedin size={24} /></a>
//         </div>
//         <p>&copy; 2024 Smart Hire. All rights reserved.</p>
//       </div>
//     </footer>
//   </div>
// );
// };
//
// const FeatureCard = ({ icon, title, description }:{icon:any, title:string, description:string }) => (
//   <div className="bg-white p-6 rounded shadow">
//     <div className="mb-4">{icon}</div>
//     <h3 className="text-xl font-bold mb-2">{title}</h3>
//     <p>{description}</p>
//   </div>
// );
//
// const TestimonialCard = ({ name, title, photo, quote }:{name:string, title:string, photo:any, quote:string}) => (
//   <div className="bg-white p-6 rounded shadow">
//     <img src={photo} alt={name} className="w-16 h-16 rounded-full mx-auto mb-4" />
//     <h3 className="text-lg font-bold">{name}</h3>
//     <p className="text-sm text-gray-600 mb-2">{title}</p>
//     <p className="italic">"{quote}"</p>
//   </div>
// );
//
// export default SmartHireLanding;
